window.PLTool = (() => {
  const $ = id => document.getElementById(id);
  const embedded = window.self !== window.top;
  const send = m => { if (embedded) try { parent.postMessage(m, '*'); } catch (e) {} };
  let cfg = {}, level = 'simple', shared = {};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const field = (id, label, kind, o = {}) => `<div class="f"><label for="${id}">${label}</label><div class="${kind === 'money' ? 'money' : kind === 'pct' ? 'pctf' : ''}"><input id="${id}" type="number" inputmode="decimal" min="${o.min ?? 0}" max="${o.max ?? (kind === 'pct' ? 100 : kind === 'money' ? 1e9 : 99999)}" step="${o.step ?? (kind === 'money' ? 100 : 1)}" value="${o.value ?? ''}"${o.ph ? ` placeholder="${o.ph}"` : ''}></div>${o.hint ? `<span class="hint">${o.hint}</span>` : ''}</div>`;
  const select = (id, label, opts, value, hint) => `<div class="f"><label for="${id}">${label}</label><select id="${id}">${opts.map(([v, t]) => `<option value="${v}"${String(v) === String(value) ? ' selected' : ''}>${t}</option>`).join('')}</select>${hint ? `<span class="hint">${hint}</span>` : ''}</div>`;
  const num = (id, d = 0) => { const e = $(id), p = parseFloat(e.value), v = Number.isFinite(p) ? p : d; return Math.min(e.max !== '' && e.max != null ? +e.max : 1e9, Math.max(e.min !== '' && e.min != null ? +e.min : -1e9, v)); };
  const kpi = (label, value, note) => `<div class="kpi"><span>${label}</span><strong>${value}</strong>${note ? `<small>${note}</small>` : ''}</div>`;

  function setLevel(l) {
    level = l; document.body.dataset.level = l;
    document.querySelectorAll('#levels [data-level]').forEach(b => b.setAttribute('aria-selected', b.dataset.level === l));
    cfg.render && cfg.render(l);
  }
  function start(c) {
    cfg = c;
    document.body.classList.toggle('embed', embedded);
    if (c.levels) {
      $('levels').innerHTML = ['simple', 'explore', 'analyze'].map(l => `<button type="button" role="tab" data-level="${l}"><b>${l[0].toUpperCase() + l.slice(1)}</b><span>${c.levels[l]}</span></button>`).join('');
      $('levels').addEventListener('click', e => { const b = e.target.closest('[data-level]'); if (b) setLevel(b.dataset.level); });
    }
    if ($('notice')) $('notice').innerHTML = `<p><strong>Before you rely on this.</strong> ${c.notice} Education and estimates only, based on what you enter. Not legal, tax, financial or appraisal advice, not a loan application, approval or commitment to lend. Rules change and lenders can be stricter. Nothing you enter here is sent to us or saved after you close the page. <a href="index.html#terms" data-go="terms">Terms and disclosures</a></p>`;
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-go]'); if (!a || !embedded) return;
      e.preventDefault(); send({go: a.dataset.go, gq: a.dataset.gq || null, pass: a.dataset.pass ? JSON.parse(a.dataset.pass) : null});
    });
    document.addEventListener('input', e => { if (e.target.matches('input,select,textarea')) cfg.render(level); });
    addEventListener('message', e => {
      const d = e.data || {};
      if ('theme' in d) { if (d.theme === 'dark' || d.theme === 'light') document.documentElement.setAttribute('data-theme', d.theme); else document.documentElement.removeAttribute('data-theme'); }
      if (d.shared) { shared = d.shared; c.onShared && c.onShared(shared); }
    });
    new ResizeObserver(() => send({calcHeight: Math.ceil(document.body.getBoundingClientRect().height)})).observe(document.body);
    setLevel('simple');
    send({ready: c.id});
  }
  const soon = (...kinds) => { const t = window.loanSoon(kinds); $('soon').textContent = t; $('soon').hidden = !t; };
  return {soon, $, esc, field, select, num, kpi, start, setLevel, render: () => cfg.render(level), level: () => level, shared: () => shared,
    save: v => send({save: v, tool: cfg.id})};
})();
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  const box = document.getElementById(b.dataset.copy), was = b.dataset.label || (b.dataset.label = b.textContent);
  try { await navigator.clipboard.writeText(box.innerText); b.textContent = 'Copied'; }
  catch (err) { const r = document.createRange(); r.selectNodeContents(box); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Selected, now copy'; }
  setTimeout(() => { b.textContent = was; }, 2000);
});
if (!window.__tabKeys) { window.__tabKeys = 1; document.addEventListener('keydown', e => {
  const t = e.target.closest && e.target.closest('[role=tablist] [role=tab]'); if (!t || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
  const tabs = [...t.closest('[role=tablist]').querySelectorAll('[role=tab]')], i = tabs.indexOf(t);
  const to = tabs[e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
  e.preventDefault(); to.focus(); if (to.tagName === 'BUTTON') to.click(); }); }
