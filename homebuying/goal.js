window.PLGoal = (() => {
  const $ = id => document.getElementById(id);
  const send = m => { if (window.self !== window.top) try { parent.postMessage(m, '*'); } catch (e) {} };
  const OPTIONS = [['', 'Not sure yet'], ['sell', 'Sell or move later'], ['keep', 'Keep it for life']];
  const NOTE = {
    '': 'Your plan changes which costs and taxes matter most. You can change it at any time.',
    sell: 'We lead with what a sale would leave you after costs and tax.',
    keep: 'We lead with what could pass to your family, and the tax a step-up in basis erases.',
  };
  let plan = '', id = null, render = () => {};
  const clean = p => p === 'keep' || p === 'sell' ? p : '';
  const field = (fid, label = 'Your plan for this home') => `<div class="f"><label for="${fid}">${label}</label><select id="${fid}">${OPTIONS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select><span class="hint" id="${fid}Note"></span></div>`;
  function sync() { if (!id || !$(id)) return; $(id).value = plan; $(id + 'Note').textContent = NOTE[plan]; }
  function set(p, tell = true) { p = clean(p); if (p === plan) return false; plan = p; sync(); if (tell) send({save: {plan}, tool: 'goal'}); return true; }
  function bind(cfg) { id = cfg.field || null; render = cfg.render || (() => {}); sync(); }
  document.addEventListener('input', e => { if (id && e.target.id === id && set(e.target.value)) render(plan); }, true);
  addEventListener('message', e => { const g = e.data && e.data.shared && e.data.shared.goal; if (g && set(g.plan, false)) render(plan); });
  return {get: () => plan, set: p => set(p), bind, field};
})();
