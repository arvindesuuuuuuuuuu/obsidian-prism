// Obsidian Prism Account Switcher Daemon Bridge (src/daemon/account-switcher-bridge.mjs)
// Connects Obsidian Prism UI (Home Studio & Settings) to the migrated account-switcher engine.
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { sanitizeSecretText } from '../../sidecars/daemon/redact.mjs';

const execFileAsync = promisify(execFile);

export const ACCOUNT_ACTIONS = new Set([
  'account-status',
  'account-list',
  'account-save',
  'account-switch',
  'account-next',
  'account-delete',
  'account-quota',
  'account-prepare-signin',
  'account-set-plan',
  'account-reload',
  'account-restart',
]);

export function isAccountAction(action) {
  return typeof action === 'string' && ACCOUNT_ACTIONS.has(action);
}

export function syncSwitchModeToProfiles(mode, homeDir = os.homedir()) {
  const safeMode = mode === 'reload' ? 'reload' : mode === 'restart' ? 'restart' : '';
  if (!safeMode) return false;
  try {
    const cfgDir = path.join(homeDir, '.gemini', 'config', 'account-switcher');
    const profilesPath = path.join(cfgDir, 'profiles.json');
    let db = { version: 1, active_profile: '', profiles: {} };
    if (fs.existsSync(profilesPath)) {
      const raw = fs.readFileSync(profilesPath, 'utf8').replace(/^\uFEFF/, '').trim();
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) db = parsed;
      }
    }
    db.settings = { ...(db.settings && typeof db.settings === 'object' ? db.settings : {}), switch_mode: safeMode };
    fs.mkdirSync(cfgDir, { recursive: true });
    const tmp = `${profilesPath}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(db, null, 4), 'utf8');
    fs.renameSync(tmp, profilesPath);
    return true;
  } catch {
    return false;
  }
}

function resolvePythonBin() {
  return process.platform === 'win32' ? 'python' : 'python3';
}

function resolveAccountSwitcherScript(rootDir, platform = process.platform, homeDir = os.homedir()) {
  const isWin = platform === 'win32';
  const relFile = isWin ? 'account-switcher.ps1' : 'account-switcher.py';
  const candidates = [];
  if (rootDir) {
    candidates.push(path.join(rootDir, 'sidecars', 'account-switcher', relFile));
  }
  candidates.push(
    path.join(homeDir, '.gemini', 'config', 'plugins', 'account-switcher', 'skills', 'account-switcher', 'scripts', relFile)
  );
  for (const cand of candidates) {
    try {
      if (cand && fs.existsSync(cand) && fs.statSync(cand).isFile()) {
        return { ok: true, scriptPath: cand, kind: isWin ? 'ps1' : 'py' };
      }
    } catch {}
  }
  return { ok: false, error: 'account_switcher_script_not_found', candidates };
}

function cleanShortText(val, maxLen = 120) {
  if (typeof val !== 'string') return '';
  const trimmed = val.replace(/[\x00-\x1f\x7f]/g, '').trim();
  return trimmed.slice(0, maxLen);
}

function stripCredentialBlobs(value) {
  if (!value || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map(stripCredentialBlobs);
  const out = {};
  for (const [k, v] of Object.entries(value)) {
    if (k === 'credential_blob') continue;
    out[k] = v && typeof v === 'object' ? stripCredentialBlobs(v) : v;
  }
  return out;
}

function parseJsonFromOutput(stdout, stderr) {
  const raw = String(stdout || '').trim();
  if (!raw) {
    return { parsed: null, rawError: String(stderr || '').trim() };
  }
  try {
    return { parsed: stripCredentialBlobs(JSON.parse(raw)), rawError: '' };
  } catch {
    const firstObj = raw.indexOf('{');
    const lastObj = raw.lastIndexOf('}');
    if (firstObj >= 0 && lastObj > firstObj) {
      try {
        return { parsed: stripCredentialBlobs(JSON.parse(raw.slice(firstObj, lastObj + 1))), rawError: '' };
      } catch {}
    }
    return { parsed: null, rawError: sanitizeSecretText(raw || String(stderr || '').trim()) };
  }
}

async function runSwitcherCli(scriptInfo, cliArgs, timeoutMs = 25000) {
  const exe =
    scriptInfo.kind === 'ps1'
      ? 'powershell.exe'
      : resolvePythonBin();
  const fullArgs =
    scriptInfo.kind === 'ps1'
      ? ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', scriptInfo.scriptPath, ...cliArgs]
      : [scriptInfo.scriptPath, ...cliArgs];

  try {
    const { stdout, stderr } = await execFileAsync(exe, fullArgs, {
      timeout: timeoutMs,
      maxBuffer: 2 * 1024 * 1024,
      windowsHide: true,
    });
    const { parsed, rawError } = parseJsonFromOutput(stdout, stderr);
    return {
      ok: true,
      exitCode: 0,
      data: parsed,
      message: rawError || (parsed && typeof parsed.message === 'string' ? parsed.message : ''),
      stderr: sanitizeSecretText(String(stderr || '').trim()),
    };
  } catch (err) {
    const stdout = err?.stdout ? String(err.stdout) : '';
    const stderr = err?.stderr ? String(err.stderr) : '';
    const { parsed, rawError } = parseJsonFromOutput(stdout, stderr);
    const errText = sanitizeSecretText(rawError || stderr || err?.message || 'account_switcher_exec_failed');
    return {
      ok: false,
      exitCode: typeof err?.code === 'number' ? err.code : 1,
      data: parsed,
      error: errText,
      stderr: sanitizeSecretText(stderr.trim()),
    };
  }
}

async function fetchAccountSnapshot(scriptInfo, action) {
  const [listRes, activeRes] = await Promise.all([
    runSwitcherCli(scriptInfo, ['list', '--json'], 20000),
    runSwitcherCli(scriptInfo, ['active', '--json'], 20000),
  ]);

  const listData = listRes.data && typeof listRes.data === 'object' ? listRes.data : {};
  const activeData = activeRes.data && typeof activeRes.data === 'object' ? activeRes.data : null;

  if (!listRes.ok && !listRes.data) {
    return {
      ok: false,
      action,
      error: listRes.error || 'account_list_failed',
      active: activeData,
      profiles: [],
    };
  }

  return {
    ok: true,
    action,
    active_profile: listData.active_profile || activeData?.profile_name || '',
    live_email: listData.live_email || activeData?.email || '',
    active: activeData,
    profiles: Array.isArray(listData.profiles) ? listData.profiles : [],
    migrated: true,
  };
}

export async function executeAccountAction(action, rawInput = {}, { rootDir = '' } = {}) {
  if (!isAccountAction(action)) {
    return { ok: false, action, error: 'unsupported_account_action' };
  }

  const scriptInfo = resolveAccountSwitcherScript(rootDir);
  if (!scriptInfo.ok) {
    return { ok: false, action, error: scriptInfo.error };
  }

  const input = rawInput && typeof rawInput === 'object' ? rawInput : {};
  const targetName = cleanShortText(input.name ?? input.profile ?? '');
  const planName = cleanShortText(input.plan ?? input.value ?? '', 32);
  const force = input.force === true || input.force === 'true';
  const noReload = input.noReload === true || input.noReload === 'true';
  const useRestart = input.restart === true || input.restart === 'true';

  if (action === 'account-status' || action === 'account-list') {
    return fetchAccountSnapshot(scriptInfo, action);
  }

  if (action === 'account-quota') {
    const qRes = await runSwitcherCli(scriptInfo, ['quota', '--all', '--json'], 35000);
    const snap = await fetchAccountSnapshot(scriptInfo, action);
    return {
      ...snap,
      ok: snap.ok && (qRes.ok || Boolean(qRes.data)),
      quotaSync: qRes.data || null,
      error: qRes.ok ? snap.error : qRes.error || snap.error,
    };
  }

  if (action === 'account-save') {
    const args = ['save'];
    if (targetName) args.push(targetName);
    if (force) args.push('--force');
    args.push('--json');
    const saveRes = await runSwitcherCli(scriptInfo, args, 25000);
    const snap = await fetchAccountSnapshot(scriptInfo, action);
    const alreadyExists = !saveRes.data && /already exists/i.test(saveRes.message || '');
    return {
      ...snap,
      ok: Boolean(saveRes.ok && !alreadyExists && saveRes.data?.status === 'saved'),
      saved: saveRes.data || null,
      error: alreadyExists ? 'profile_exists' : saveRes.ok ? undefined : saveRes.error || saveRes.message,
      message: saveRes.message || undefined,
    };
  }

  if (action === 'account-switch') {
    if (!targetName) {
      return { ok: false, action, error: 'profile_name_required' };
    }
    const args = ['switch', targetName];
    if (noReload) args.push('--no-reload');
    if (useRestart) args.push('--restart');
    args.push('--json');
    const swRes = await runSwitcherCli(scriptInfo, args, 25000);
    return {
      ok: Boolean(swRes.ok && swRes.data?.status === 'switched'),
      action,
      switched: swRes.data || null,
      error: swRes.ok ? undefined : swRes.error || swRes.message || 'account_switch_failed',
    };
  }

  if (action === 'account-next') {
    const args = ['next'];
    if (noReload) args.push('--no-reload');
    if (useRestart) args.push('--restart');
    args.push('--json');
    const nextRes = await runSwitcherCli(scriptInfo, args, 25000);
    return {
      ok: Boolean(nextRes.ok && nextRes.data?.status === 'switched'),
      action,
      switched: nextRes.data || null,
      error: nextRes.ok ? undefined : nextRes.error || nextRes.message || 'account_next_failed',
    };
  }

  if (action === 'account-prepare-signin') {
    const args = ['prepare-signin'];
    if (noReload) args.push('--no-reload');
    if (useRestart) args.push('--restart');
    args.push('--json');
    const prepRes = await runSwitcherCli(scriptInfo, args, 25000);
    return {
      ok: Boolean(prepRes.ok && prepRes.data?.status === 'ready_for_signin'),
      action,
      signin: prepRes.data || null,
      error: prepRes.ok ? undefined : prepRes.error || prepRes.message || 'account_prepare_signin_failed',
    };
  }

  if (action === 'account-delete') {
    if (!targetName) {
      return { ok: false, action, error: 'profile_name_required' };
    }
    const delRes = await runSwitcherCli(scriptInfo, ['delete', targetName, '--json'], 20000);
    const snap = await fetchAccountSnapshot(scriptInfo, action);
    return {
      ...snap,
      ok: Boolean(delRes.ok && delRes.data?.status === 'deleted'),
      deleted: delRes.data || null,
      error: delRes.ok ? undefined : delRes.error || delRes.message || 'account_delete_failed',
    };
  }

  if (action === 'account-set-plan') {
    if (!targetName) {
      return { ok: false, action, error: 'profile_name_required' };
    }
    const safePlan = planName || 'Pro';
    const planRes = await runSwitcherCli(scriptInfo, ['set-plan', targetName, safePlan, '--json'], 20000);
    const snap = await fetchAccountSnapshot(scriptInfo, action);
    return {
      ...snap,
      ok: Boolean(planRes.ok && planRes.data?.status === 'ok'),
      updatedPlan: planRes.data || null,
      error: planRes.ok ? undefined : planRes.error || planRes.message || 'account_set_plan_failed',
    };
  }

  if (action === 'account-reload') {
    const res = await runSwitcherCli(scriptInfo, ['reload', '--json'], 15000);
    return {
      ok: Boolean(res.ok && res.data?.success),
      action,
      result: res.data || null,
      error: res.ok && res.data?.success ? undefined : res.error || res.data?.error || 'account_reload_failed',
    };
  }

  if (action === 'account-restart') {
    const res = await runSwitcherCli(scriptInfo, ['restart', '--json'], 15000);
    return {
      ok: Boolean(res.ok && res.data?.status !== 'error'),
      action,
      result: res.data || null,
      error: res.ok ? undefined : res.error || res.data?.message || 'account_restart_failed',
    };
  }

  return { ok: false, action, error: 'unsupported_account_action' };
}
