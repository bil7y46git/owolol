window.PLRate = (() => {
  const $ = id => document.getElementById(id);
  const send = m => { if (window.self !== window.top) try { parent.postMessage(m, '*'); } catch (e) {} };
  const good = v => Number.isFinite(v) && v >= 0.5 && v <= 20;
  const kindOf = p => ['fha', 'va', 'investor', 'dscr'].includes(p) ? p : 'home';
  const asOf = () => (window.PRICING && window.PRICING.asOf) || '';
  const text = v => String(+v.toFixed(3));
  const bound = {};
  document.head.insertAdjacentHTML('beforeend', '<style>.linkbtn{font:inherit;padding:0;border:0;background:none;color:var(--primary,var(--accent));text-decoration:underline;cursor:pointer}</style>');
  let own = {home: null, fha: null, va: null, investor: null, dscr: null};
  const get = program => own[kindOf(program)];
  const bind = (id, cfg) => { bound[id] = {...cfg, kind: null, note: ''}; };
  function use(id) {
    const b = bound[id], el = $(id), kind = kindOf(b.program()), sample = b.sample();
    if (b.kind !== kind) { b.kind = kind; el.value = own[kind] ?? ''; }
    el.placeholder = text(sample);
    const note = own[kind] != null ? `Using your rate. <button type="button" class="linkbtn" data-sample="${id}">Use the ${text(sample)}% sample</button>`
      : el.value !== '' ? `Enter a rate from 0.5% to 20%. Using our ${text(sample)}% sample until then.`
      : `Have a quote? Enter it here. Left blank, we use our ${asOf()} sample, ${text(sample)}%.`;
    if (note !== b.note) { b.note = note; $(id + 'Note').innerHTML = note; }
    return own[kind] ?? sample;
  }

  const field = (id, label = 'Your interest rate (optional)') => `<div class="f"><label for="${id}">${label}</label><div class="pctf"><input id="${id}" type="number" inputmode="decimal" min="0" max="20" step="0.125" aria-describedby="${id}Note"></div><span class="hint" id="${id}Note"></span></div>`;
  const source = program => get(program) != null ? 'the rate you entered, not a quote from us' : `sample pricing for ${asOf()}, not a quote`;
  document.addEventListener('input', e => {
    const b = bound[e.target.id]; if (!b || !b.kind) return;
    const v = parseFloat(e.target.value);
    own = {...own, [b.kind]: good(v) ? v : null};
    send({save: own, tool: 'rate'});
  }, true);
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-sample]'); if (!b) return;
    const el = $(b.dataset.sample); el.value = ''; el.focus(); el.dispatchEvent(new Event('input', {bubbles: true}));
  });
  addEventListener('message', e => {
    const next = e.data && e.data.shared && e.data.shared.rate;
    if (!next || JSON.stringify({...own, ...next}) === JSON.stringify(own)) return;
    own = {...own, ...next};
    for (const [id, b] of Object.entries(bound)) {
      const el = $(id);
      if (!(document.hasFocus() && document.activeElement === el)) el.value = own[b.kind] ?? '';
      b.render();
    }
  });
  if (!window.PLTool) addEventListener('DOMContentLoaded', () => send({ready: 'rate'}));
  return {get, bind, use, field, source};
})();
if (!window.__tabKeys) { window.__tabKeys = 1; document.addEventListener('keydown', e => {
  const t = e.target.closest && e.target.closest('[role=tablist] [role=tab]'); if (!t || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
  const tabs = [...t.closest('[role=tablist]').querySelectorAll('[role=tab]')], i = tabs.indexOf(t);
  const to = tabs[e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
  e.preventDefault(); to.focus(); if (to.tagName === 'BUTTON') to.click(); }); }
