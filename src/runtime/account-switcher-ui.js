// Obsidian Prism Account Switcher UI (src/runtime/account-switcher-ui.js)
// Theme-native zero-HTML-sink renderer aligned with Obsidian Prism optical tokens across dark/light/warm/host palettes.
(function (root, factory) {
  const api = factory(root);
  if (root) root.__agPrismAccountSwitcherUi = api;
  if (typeof window !== 'undefined' && window && window !== root) {
    window.__agPrismAccountSwitcherUi = api;
  }
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function (G) {
  'use strict';

  const STYLE_ID = 'ag-prism-account-switcher-css';
  const ATTR_NO_TR = 'data-ag-no-i18n';

  const CSS_TEXT = [
    '.ag-cs-acct-wrap{display:flex;flex-direction:column;gap:10px;width:100%;box-sizing:border-box;font-family:var(--font-sans,inherit);color:var(--foreground)}',
    '.ag-cs-acct-hero-shell{position:relative;width:100%}',
    '.ag-cs-acct-hero-shell[data-has-mascots="1"]{margin-top:34px}',
    '.ag-cs-acct-mascot-stage{position:absolute;inset-inline:0;width:auto;bottom:calc(100% - 9px);height:84px;z-index:22;pointer-events:none;user-select:none;overflow:visible}',
    '.ag-cs-acct-hero{position:relative;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:11px 12px;border-radius:var(--ag-cs-r-md,10px);border:1px solid color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 34%,var(--_kb,var(--ag-cs-border-1)));background-color:var(--_tb,var(--_k0));background-image:radial-gradient(120% 72px at 0% 0%,color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 13%,transparent),transparent 72%);box-shadow:var(--_sp,inset 0 1px 0 #FFFFFF12);transition:var(--_t3)}',
    '.ag-cs-acct-id{display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 190px}',
    '.ag-cs-acct-av{position:relative;width:34px;height:34px;border-radius:999px;flex:0 0 34px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:var(--foreground);background:color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 18%,var(--_k1));border:1px solid color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 46%,var(--_kb));box-shadow:var(--_sp),0 0 0 2px color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 12%,transparent);overflow:hidden}',
    '.ag-cs-acct-av[data-sm="1"]{width:28px;height:28px;flex:0 0 28px;font-size:11.5px;box-shadow:var(--_sp)}',
    '.ag-cs-acct-av img{width:100%;height:100%;object-fit:cover;display:block}',
    '.ag-cs-acct-meta{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto}',
    '.ag-cs-acct-trow{display:flex;align-items:center;gap:5px;flex-wrap:wrap;min-width:0}',
    '.ag-cs-acct-name{font-size:12.5px;font-weight:600;letter-spacing:-.01em;color:var(--foreground);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px}',
    '.ag-cs-acct-email{font-size:11px;line-height:15px;color:var(--muted-foreground);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ag-cs-acct-pill{display:inline-flex;align-items:center;height:18px;padding:0 7px;border-radius:999px;font-size:10px;font-weight:600;line-height:1;border:1px solid var(--_kb,var(--ag-cs-border-1));background:var(--ag-cs-pill-bg,var(--_k1));color:var(--secondary-foreground);box-shadow:var(--_sp);white-space:nowrap}',
    '.ag-cs-acct-pill[data-tone="active"]{color:var(--ag-cs-accent,var(--primary,#669DF6));border-color:color-mix(in srgb,currentColor 32%,var(--_kb));background:color-mix(in srgb,currentColor 11%,transparent)}',
    '.ag-cs-acct-pill[data-tone="ok"]{color:var(--success,#50A37B);border-color:color-mix(in srgb,var(--success,#50A37B) 34%,var(--_kb));background:color-mix(in srgb,var(--success,#50A37B) 10%,transparent)}',
    '.ag-cs-acct-pill[data-tone="warn"]{color:var(--warning,#D97706);border-color:color-mix(in srgb,var(--warning,#D97706) 38%,var(--_kb));background:color-mix(in srgb,var(--warning,#D97706) 11%,transparent)}',
    '.ag-cs-acct-acts{display:flex;align-items:center;gap:6px;flex-wrap:wrap}',
    '.ag-cs-acct-bar{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:7px 9px;border-radius:var(--ag-cs-r-md,10px);border:1px solid var(--_kb,var(--ag-cs-border-1));background:var(--_k1,var(--_tb));box-shadow:var(--_kw)}',
    '.ag-cs-acct-input{box-sizing:border-box;flex:1 1 138px;min-width:110px;height:28px;padding:0 9px;border-radius:var(--ag-cs-r-sm,7px);border:1px solid var(--ag-cs-border-1,var(--_kb));background:color-mix(in srgb,var(--background,#0D0F14) 68%,var(--card,#141418));color:var(--foreground);font-family:inherit;font-size:12px;outline:0;transition:border-color 120ms ease,box-shadow 120ms ease}',
    '.ag-cs-acct-input::placeholder{color:var(--muted-foreground);opacity:.78}',
    '.ag-cs-acct-input:focus{border-color:color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 58%,var(--ag-cs-border-2));box-shadow:0 0 0 2px color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 16%,transparent)}',
    '.ag-cs-acct-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:5px;height:26px;padding:0 10px;border-radius:var(--ag-cs-r-sm,7px);border:1px solid var(--ag-cs-border-2,var(--_kb));background:var(--ag-cs-pill-bg,var(--_tb));box-shadow:var(--_sp);color:var(--secondary-foreground,var(--foreground));font-family:inherit;font-size:11.5px;font-weight:500;cursor:pointer;white-space:nowrap;transition:var(--_t2),var(--_ts,transform .12s ease)}',
    '.ag-cs-acct-btn:hover:not(:disabled){background:var(--ag-cs-hover-wash);border-color:color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 40%,var(--ag-cs-border-2));color:var(--foreground)}',
    '.ag-cs-acct-btn:active:not(:disabled){transform:scale(.96)}',
    '.ag-cs-acct-btn:focus-visible{outline:2px solid var(--ag-cs-accent,var(--primary,#669DF6));outline-offset:1px}',
    '.ag-cs-acct-btn:disabled{opacity:.48;cursor:default}',
    '.ag-cs-acct-btn[data-tone="primary"]{border-color:color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 44%,var(--ag-cs-border-2));background:color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 15%,var(--ag-cs-pill-bg));color:var(--foreground);font-weight:600}',
    '.ag-cs-acct-btn[data-tone="primary"]:hover:not(:disabled){background:color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 24%,var(--ag-cs-pill-bg));border-color:color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 62%,var(--ag-cs-border-2))}',
    '.ag-cs-acct-btn[data-tone="danger"]{color:var(--error,#F87171);border-color:color-mix(in srgb,var(--error,#F87171) 42%,var(--ag-cs-border-2));background:color-mix(in srgb,var(--error,#F87171) 12%,transparent)}',
    '.ag-cs-acct-btn[data-tone="danger"]:hover:not(:disabled){background:color-mix(in srgb,var(--error,#F87171) 20%,transparent)}',
    '.ag-cs-acct-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(225px,1fr));gap:8px}',
    '.ag-cs-acct-wrap[data-mode="settings"] .ag-cs-acct-grid{grid-template-columns:1fr}',
    '.ag-cs-acct-card{display:flex;flex-direction:column;gap:8px;padding:10px 11px;border-radius:var(--ag-cs-r-md,10px);border:1px solid var(--_kb,var(--ag-cs-border-1));background:var(--_tb,var(--_k0));box-shadow:var(--_sp);transition:var(--_t3),box-shadow .14s ease}',
    '.ag-cs-acct-card:hover{border-color:var(--ag-cs-border-2);background:color-mix(in srgb,var(--foreground) 4%,var(--card,var(--_tb)))}',
    '.ag-cs-acct-card[data-active="1"]{border-color:color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 44%,var(--_kb));background-image:radial-gradient(108% 64px at 50% 0,color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 10%,transparent),transparent 76%);box-shadow:var(--_sp),0 4px 14px -8px color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 36%,transparent)}',
    '.ag-cs-acct-card-top{display:flex;align-items:center;justify-content:space-between;gap:8px}',
    '.ag-cs-acct-qgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}',
    '.ag-cs-acct-qitem{display:flex;flex-direction:column;gap:3px;min-width:0}',
    '.ag-cs-acct-qhead{display:flex;align-items:baseline;justify-content:space-between;gap:4px;font-size:10px}',
    '.ag-cs-acct-qlbl{color:var(--muted-foreground);white-space:nowrap}',
    '.ag-cs-acct-qval{color:var(--foreground);font-family:var(--ag-cs-mono-stack,monospace);font-weight:600;font-variant-numeric:tabular-nums}',
    '.ag-cs-acct-qbar{position:relative;height:4px;border-radius:999px;background:var(--_k1);box-shadow:var(--_kw);overflow:hidden}',
    '.ag-cs-acct-qfill{position:absolute;inset:0 auto 0 0;border-radius:999px;background:linear-gradient(90deg,var(--ag-cs-accent,var(--primary,#669DF6)),color-mix(in srgb,var(--ag-cs-accent,var(--primary,#669DF6)) 70%,#FFF))}',
    '.ag-cs-acct-qitem[data-warn="1"] .ag-cs-acct-qfill{background:linear-gradient(90deg,#D97706,#FBBF24)}',
    '.ag-cs-acct-qitem[data-warn="2"] .ag-cs-acct-qfill{background:linear-gradient(90deg,#DC2626,#F87171)}',
    '.ag-cs-acct-foot{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:4px;border-top:1px solid var(--_kb,var(--ag-cs-border-1))}',
    '.ag-cs-acct-plansel{height:24px;padding:0 6px;border-radius:var(--ag-cs-r-sm,6px);border:1px solid var(--_kb,var(--ag-cs-border-1));background:var(--ag-cs-pill-bg,var(--_tb));color:var(--secondary-foreground);font-size:10.5px;font-weight:600;font-family:inherit;outline:0;cursor:pointer;color-scheme:inherit}',
    '.ag-cs-acct-plansel option{background:var(--card,#141418);color:var(--foreground,#F2F2F5)}',
    '.ag-cs-acct-status{display:inline-flex;align-items:center;align-self:flex-start;max-width:100%;padding:3px 10px;border-radius:999px;border:1px solid var(--ag-cs-border-1);background:var(--ag-cs-pill-bg);color:var(--muted-foreground);font-size:11px;line-height:16px}',
    '.ag-cs-acct-status[data-tone="ok"]{color:var(--success,#50A37B);border-color:color-mix(in srgb,var(--success,#50A37B) 38%,var(--ag-cs-border-1))}',
    '.ag-cs-acct-status[data-tone="err"]{color:var(--error,#E5534B);border-color:color-mix(in srgb,var(--error,#E5534B) 38%,var(--ag-cs-border-1))}',
    ':is(html[data-ag-cs-theme="light"],html>body:is(.theme-light,.light-theme,.light)) .ag-cs-acct-input{background:#FFFFFF;color:#0F172A;border-color:rgba(15,23,42,.18)}',
    ':is(html[data-ag-cs-theme="light"],html>body:is(.theme-light,.light-theme,.light)) .ag-cs-acct-plansel option{background:#FFFFFF;color:#0F172A}',
    'html[data-ag-cs-motion="off"] :is(.ag-cs-acct-hero,.ag-cs-acct-card,.ag-cs-acct-btn,.ag-cs-acct-input),html[data-ag-cs-motion="subtle"] .ag-cs-acct-btn:active{transform:none!important;transition:none!important}',
  ].join('\n');

  let cachedState = null;
  let pendingFetch = null;
  let busyAction = '';
  let statusMsg = '';
  let statusTone = 'idle';
  let confirmDeleteName = '';
  const mountedRoots = new Set();
  const stageHandles = new WeakMap();

  function disposeStage(container) {
    const prev = container ? stageHandles.get(container) : null;
    if (prev) {
      try { prev.dispose?.(); } catch {}
      stageHandles.delete(container);
    }
  }

  function getDoc(opts) {
    return opts?.doc || (typeof document !== 'undefined' ? document : null);
  }

  function getWin() {
    return typeof window !== 'undefined' ? window : G;
  }

  function ensureStyle(doc) {
    if (!doc || !doc.head) return;
    let st = doc.getElementById ? doc.getElementById(STYLE_ID) : null;
    if (!st) {
      st = doc.createElement('style');
      st.id = STYLE_ID;
      st.textContent = CSS_TEXT;
      doc.head.appendChild(st);
    } else if (st.textContent !== CSS_TEXT) {
      st.textContent = CSS_TEXT;
    }
  }

  function mk(doc, tag, cls, txt, attrs) {
    if (txt && typeof txt === 'object') {
      attrs = txt;
      txt = null;
    }
    const el = doc.createElement(tag);
    if (cls) el.className = cls;
    if (txt !== undefined && txt !== null) el.textContent = String(txt);
    if (attrs && el.setAttribute) {
      for (const k of Object.keys(attrs)) {
        if (attrs[k] !== undefined && attrs[k] !== null) el.setAttribute(k, String(attrs[k]));
      }
    }
    return el;
  }

  function ap(parent, ...children) {
    for (const c of children) {
      if (c) parent.appendChild(c);
    }
    return parent;
  }

  function clearEl(el) {
    if (!el) return;
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function mkBtn(doc, label, tone, onClick, disabled) {
    const b = mk(doc, 'button', 'ag-cs-acct-btn', label, { type: 'button' });
    if (tone) b.setAttribute('data-tone', tone);
    if (disabled) b.disabled = true;
    b.addEventListener('click', (ev) => {
      ev?.stopPropagation?.();
      onClick(ev);
    });
    return b;
  }

  async function callAccountAction(action, payload) {
    const win = getWin();
    const bridge = win?.__agPrismRepoBridge || G.__agPrismRepoBridge;
    const req = Object.assign({}, payload || {}, { action });
    if (typeof bridge === 'function') return bridge(req);
    if (bridge && typeof bridge.call === 'function') return bridge.call(req);
    if (bridge && typeof bridge[action] === 'function') return bridge[action](req);
    return { ok: false, offline: true, action, error: 'Daemon bridge offline' };
  }

  function isSameEmail(a, b) {
    return Boolean(a && b && String(a).trim().toLowerCase() === String(b).trim().toLowerCase());
  }

  function parsePct(str, qObj) {
    if (qObj && typeof qObj.remainingExact === 'number' && Number.isFinite(qObj.remainingExact)) {
      return Math.max(0, Math.min(100, qObj.remainingExact));
    }
    if (qObj && typeof qObj.remaining === 'number' && Number.isFinite(qObj.remaining)) {
      return Math.max(0, Math.min(100, qObj.remaining));
    }
    const m = String(str || '').match(/(\d+(?:\.\d+)?)\s*%/);
    return m ? Math.max(0, Math.min(100, Number(m[1]))) : null;
  }

  function makeQuotaBar(doc, label, pctStr, qObj) {
    const pct = parsePct(pctStr, qObj);
    const warn = pct === null ? '' : pct <= 15 ? '2' : pct <= 35 ? '1' : '';
    const item = mk(doc, 'div', 'ag-cs-acct-qitem', warn ? { 'data-warn': warn } : null);
    const head = mk(doc, 'div', 'ag-cs-acct-qhead');
    ap(head, mk(doc, 'span', 'ag-cs-acct-qlbl', label), mk(doc, 'span', 'ag-cs-acct-qval', pct === null ? '—' : Math.round(pct) + '%'));
    const track = mk(doc, 'div', 'ag-cs-acct-qbar');
    const fill = mk(doc, 'i', 'ag-cs-acct-qfill');
    fill.style.width = (pct === null ? 0 : pct).toFixed(1) + '%';
    ap(track, fill);
    return ap(item, head, track);
  }

  function makeAvatar(doc, name, email, picture, small) {
    const av = mk(doc, 'div', 'ag-cs-acct-av', small ? { 'data-sm': '1' } : null);
    const letter = String(name || email || '?').trim().charAt(0).toUpperCase() || '?';
    if (picture && typeof picture === 'string' && /^https:\/\//i.test(picture)) {
      const img = mk(doc, 'img', '', { alt: letter });
      img.referrerPolicy = 'no-referrer';
      img.src = picture;
      img.addEventListener('error', () => {
        clearEl(av);
        av.textContent = letter;
      });
      av.appendChild(img);
    } else {
      av.textContent = letter;
    }
    return av;
  }

  function rerenderAll() {
    for (const rec of Array.from(mountedRoots)) {
      if (!rec.container || rec.container.isConnected === false) {
        mountedRoots.delete(rec);
        continue;
      }
      renderInto(rec.container, rec.opts);
    }
  }

  async function refresh(force = false) {
    if (pendingFetch && !force) return pendingFetch;
    pendingFetch = callAccountAction('account-list', {})
      .then((res) => {
        if (res && res.ok) {
          cachedState = res;
        } else if (res && res.error && !cachedState) {
          statusMsg = res.error;
          statusTone = 'err';
        }
        rerenderAll();
        return res;
      })
      .catch((err) => {
        statusMsg = String(err?.message || err || 'Load failed');
        statusTone = 'err';
        rerenderAll();
        return null;
      })
      .finally(() => {
        pendingFetch = null;
      });
    return pendingFetch;
  }

  async function runAction(action, payload, okLabel) {
    if (busyAction) return;
    busyAction = action;
    statusTone = 'idle';
    statusMsg = okLabel ? okLabel + '...' : 'Working...';
    rerenderAll();
    try {
      const res = await callAccountAction(action, payload);
      if (res && res.ok) {
        if (Array.isArray(res.profiles)) cachedState = res;
        if (action === 'account-switch') {
          const target = res.switched?.profile || payload?.name || '';
          statusMsg = target ? 'Switched to ' + target + ' — relaunching Antigravity...' : 'Switched account — relaunching...';
        } else if (action === 'account-next') {
          const target = res.switched?.profile || '';
          statusMsg = target ? 'Rotated to ' + target + ' — relaunching Antigravity...' : 'Rotated account — relaunching...';
        } else if (action === 'account-prepare-signin') {
          statusMsg = 'Session cleared — sign in after relaunch, then save.';
        } else if (action === 'account-save') {
          statusMsg = 'Saved ' + (res.saved?.profile || 'profile') + '.';
        } else if (action === 'account-delete') {
          statusMsg = 'Deleted ' + (res.deleted?.profile || payload?.name || 'profile') + '.';
        } else if (action === 'account-set-plan') {
          statusMsg = 'Updated plan to ' + (res.updatedPlan?.plan || payload?.plan || 'Pro') + '.';
        } else if (action === 'account-quota') {
          statusMsg = 'Quotas synced.';
        } else if (action === 'account-reload') {
          statusMsg = 'Window reload sent.';
        } else {
          statusMsg = 'Done.';
        }
        statusTone = 'ok';
      } else {
        statusMsg = res?.error || res?.message || 'Action failed';
        statusTone = 'err';
      }
      confirmDeleteName = '';
      rerenderAll();
      if (action === 'account-save' || action === 'account-delete' || action === 'account-quota' || action === 'account-set-plan') {
        void refresh(true);
      }
    } catch (err) {
      statusMsg = String(err?.message || err || 'Action failed');
      statusTone = 'err';
      rerenderAll();
    } finally {
      busyAction = '';
      rerenderAll();
    }
  }

  function renderInto(container, opts) {
    const doc = getDoc(opts);
    if (!doc || !container) return;
    ensureStyle(doc);

    const mutate = (fn) => {
      if (typeof opts?.runGuardedMut === 'function') return opts.runGuardedMut(fn);
      return fn();
    };

    const existingInput = container.querySelector?.('[data-ag-cs-acct-name="1"]');
    const draftName = existingInput ? existingInput.value : '';
    const mode = opts?.mode === 'settings' ? 'settings' : 'studio';

    mutate(() => {
      clearEl(container);
      const wrap = mk(doc, 'div', 'ag-cs-acct-wrap', { [ATTR_NO_TR]: '1', 'data-mode': mode });

      const active = cachedState?.active || null;
      const profiles = Array.isArray(cachedState?.profiles) ? cachedState.profiles : [];
      const liveEmail = cachedState?.live_email || active?.email || '';
      const activeTitle = active?.google_name || active?.profile_name || (liveEmail ? liveEmail.split('@')[0] : 'No Active Session');
      const activeSub = liveEmail || (cachedState ? 'Sign in to Antigravity to capture session' : pendingFetch ? 'Loading accounts...' : 'Click Refresh to load accounts');
      const isBusy = Boolean(busyAction);

      // 1. Active Account Hero Card with Perched Prism Mascots
      disposeStage(container);
      const rig = G.__agDualMascotRig || getWin()?.__agDualMascotRig;
      let mSpec = 'quad-minis';
      try {
        const cfg = getWin()?.__agPrism?.getState?.()?.cfg || {};
        const ov = opts?.mascotOverride;
        const acctM = ov !== undefined ? ov : cfg.accountSwitcherMascots;
        mSpec = (acctM && acctM !== 'follow') ? acctM : (cfg.mascot || 'quad-minis');
      } catch {}
      const hasRig = Boolean(rig && typeof rig.mountDualMascotStage === 'function' && mSpec !== 'off' && mSpec !== false);
      const heroShell = mk(doc, 'div', 'ag-cs-acct-hero-shell', hasRig ? { 'data-has-mascots': '1' } : null);
      const stageEl = hasRig ? mk(doc, 'div', 'ag-cs-acct-mascot-stage ag-cs-dual-stage', { 'aria-hidden': 'true' }) : null;

      const hero = mk(doc, 'div', 'ag-cs-acct-hero');
      const idBox = mk(doc, 'div', 'ag-cs-acct-id');
      const meta = mk(doc, 'div', 'ag-cs-acct-meta');
      const titleRow = mk(doc, 'div', 'ag-cs-acct-trow');
      ap(titleRow, mk(doc, 'span', 'ag-cs-acct-name', activeTitle));
      if (active?.plan) ap(titleRow, mk(doc, 'span', 'ag-cs-acct-pill', active.plan, { 'data-tone': 'active' }));
      if (active?.profile_name) ap(titleRow, mk(doc, 'span', 'ag-cs-acct-pill', active.profile_name, { 'data-tone': 'ok' }));
      if (active?.is_expired) ap(titleRow, mk(doc, 'span', 'ag-cs-acct-pill', 'Expired', { 'data-tone': 'warn' }));
      ap(meta, titleRow, mk(doc, 'span', 'ag-cs-acct-email', activeSub));
      ap(idBox, makeAvatar(doc, activeTitle, liveEmail, active?.picture, false), meta);

      const heroBtns = mk(doc, 'div', 'ag-cs-acct-acts');
      ap(
        heroBtns,
        mkBtn(doc, busyAction === 'account-quota' ? 'Syncing...' : 'Sync Quotas', '', () => void runAction('account-quota', {}, 'Syncing quotas'), isBusy),
        mkBtn(doc, 'Refresh', '', () => { statusMsg = ''; void refresh(true); }, isBusy)
      );
      ap(hero, idBox, heroBtns);
      ap(heroShell, stageEl, hero);
      ap(wrap, heroShell);
      if (stageEl && rig) {
        try {
          const st = rig.mountDualMascotStage(stageEl, { mascot: mSpec, camp: 'claude' });
          if (st) stageHandles.set(container, st);
        } catch {}
      }

      // 2. Capture / Rotation Deck
      const bar = mk(doc, 'div', 'ag-cs-acct-bar');
      const nameInp = mk(doc, 'input', 'ag-cs-acct-input', {
        type: 'text',
        maxlength: '64',
        placeholder: active?.profile_name ? 'Name (default: ' + active.profile_name + ')' : 'Profile name (optional)',
        'data-ag-cs-acct-name': '1',
      });
      if (draftName) nameInp.value = draftName;

      ap(
        bar,
        nameInp,
        mkBtn(
          doc,
          busyAction === 'account-save' ? 'Saving...' : 'Save Current',
          'primary',
          () => void runAction('account-save', { name: String(nameInp.value || '').trim(), force: true }, 'Saving profile'),
          isBusy || !liveEmail
        ),
        mkBtn(
          doc,
          busyAction === 'account-next' ? 'Rotating...' : 'Next',
          '',
          () => void runAction('account-next', { restart: true }, 'Switching to next account'),
          isBusy || profiles.length < 2
        ),
        mkBtn(
          doc,
          busyAction === 'account-prepare-signin' ? 'Clearing...' : 'Add Account',
          '',
          () => void runAction('account-prepare-signin', { restart: true }, 'Preparing sign-in'),
          isBusy
        ),
        mkBtn(
          doc,
          'Reload',
          '',
          () => void runAction('account-reload', {}, 'Reloading window'),
          isBusy
        )
      );
      ap(wrap, bar);

      // 3. Saved Profile Cards with Native Quota Mini-Bars
      const grid = mk(doc, 'div', 'ag-cs-acct-grid');
      if (!profiles.length) {
        ap(grid, mk(doc, 'div', 'ag-cs-acct-status', cachedState ? 'No saved profiles yet. Save current session to start.' : 'Loading saved profiles...'));
      } else {
        for (const p of profiles) {
          const pName = p.Name || p.name || '';
          const pEmail = p.Email || p.email || '';
          const pPlan = p.Plan || p.plan || 'Free';
          const qMap = p.Quota && typeof p.Quota === 'object' ? p.Quota : {};
          const isAct = isSameEmail(liveEmail, pEmail) || Boolean(p.Active && String(p.Active).includes('ACTIVE'));

          const card = mk(doc, 'div', 'ag-cs-acct-card', { 'data-active': isAct ? '1' : '0' });
          const top = mk(doc, 'div', 'ag-cs-acct-card-top');
          const id = mk(doc, 'div', 'ag-cs-acct-id');
          const info = mk(doc, 'div', 'ag-cs-acct-meta');
          const trow = mk(doc, 'div', 'ag-cs-acct-trow');
          ap(trow, mk(doc, 'span', 'ag-cs-acct-name', pName || pEmail));
          if (isAct) ap(trow, mk(doc, 'span', 'ag-cs-acct-pill', 'Active', { 'data-tone': 'active' }));
          ap(info, trow);
          if (pEmail) ap(info, mk(doc, 'span', 'ag-cs-acct-email', pEmail));
          ap(id, makeAvatar(doc, p.GoogleName || pName, pEmail, p.Picture, true), info);

          const planSel = mk(doc, 'select', 'ag-cs-acct-plansel', { 'aria-label': 'Plan tier' });
          for (const tier of ['Free', 'Pro', 'Ultra']) {
            const opt = mk(doc, 'option', '', tier);
            opt.value = tier;
            ap(planSel, opt);
          }
          planSel.value = ['Free', 'Pro', 'Ultra'].includes(pPlan) ? pPlan : 'Pro';
          planSel.disabled = isBusy;
          planSel.addEventListener('change', () => {
            void runAction('account-set-plan', { name: pName, plan: planSel.value }, 'Updating plan');
          });
          ap(top, id, planSel);
          ap(card, top);

          const qgrid = mk(doc, 'div', 'ag-cs-acct-qgrid');
          ap(
            qgrid,
            makeQuotaBar(doc, 'G 5h', p.Gemini5h, qMap['gemini-5h']),
            makeQuotaBar(doc, 'G Wk', p.GeminiWeekly, qMap['gemini-weekly']),
            makeQuotaBar(doc, '3P 5h', p.Claude5h, qMap['3p-5h'])
          );
          ap(card, qgrid);

          const foot = mk(doc, 'div', 'ag-cs-acct-foot');
          const leftFoot = mk(doc, 'span', 'ag-cs-acct-email', isAct ? 'Current session' : 'Saved profile');
          const rightActs = mk(doc, 'div', 'ag-cs-acct-acts');
          if (!isAct) {
            ap(
              rightActs,
              mkBtn(
                doc,
                busyAction === 'account-switch' ? 'Switching...' : 'Switch',
                'primary',
                () => void runAction('account-switch', { name: pName, restart: true }, 'Switching to ' + pName),
                isBusy
              )
            );
          }
          if (confirmDeleteName === pName) {
            ap(
              rightActs,
              mkBtn(doc, 'Confirm', 'danger', () => void runAction('account-delete', { name: pName }, 'Deleting ' + pName), isBusy),
              mkBtn(doc, 'Cancel', '', () => { confirmDeleteName = ''; rerenderAll(); }, isBusy)
            );
          } else {
            ap(rightActs, mkBtn(doc, 'Delete', '', () => { confirmDeleteName = pName; rerenderAll(); }, isBusy));
          }
          ap(foot, leftFoot, rightActs);
          ap(card, foot);
          ap(grid, card);
        }
      }
      ap(wrap, grid);

      if (statusMsg) {
        ap(wrap, mk(doc, 'div', 'ag-cs-acct-status', statusMsg, { 'data-tone': statusTone }));
      }

      container.appendChild(wrap);
    });
  }

  function mount(container, opts) {
    if (!container) return;
    let found = null;
    for (const rec of mountedRoots) {
      if (rec.container === container) {
        found = rec;
        break;
      }
    }
    if (found) {
      found.opts = opts || found.opts;
    } else {
      mountedRoots.add({ container, opts: opts || {} });
    }
    renderInto(container, opts || {});
    if (!cachedState && !pendingFetch) {
      void refresh(false);
    }
  }

  function dispose(docOverride) {
    const doc = docOverride || (typeof document !== 'undefined' ? document : null);
    for (const rec of mountedRoots) disposeStage(rec.container);
    mountedRoots.clear();
    cachedState = null;
    pendingFetch = null;
    busyAction = '';
    statusMsg = '';
    confirmDeleteName = '';
    if (doc) {
      try { doc.getElementById?.(STYLE_ID)?.remove?.(); } catch {}
    }
  }

  return {
    STYLE_ID,
    mount,
    refresh,
    dispose,
    callAccountAction,
  };
});
