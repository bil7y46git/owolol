(() => {
  const LICENSE = 'Kupono Inc. dba Porchlight, NMLS #2734514, DRE #02341125. David Wells, NMLS #2528751, DRE #02229537.';
  const file = location.pathname.split('/').pop().replace('.html', '');
  const PRIVATE = {afford: 'For you, not for an offer. A seller who sees the most you could pay has less reason to accept less.',
    ready: 'For you only. This score is not meant for your agent, a seller or a lender.'};
  PRIVATE.calculator = PRIVATE.optimizer = PRIVATE.afford;
  const ONLY = {share: 'section[aria-live]'}; // the page made for an agent carries only the points chosen for the agent
  const PRICED = ['afford', 'budget', 'calculator', 'rentbuy', 'investor', 'cash', 'compare', 'dealsavers', 'fhava', 'income', 'listing', 'multiunit', 'neighborhood', 'offer', 'optimizer', 'rate', 'wait', 'county'];
  const REAL = 'https://www.porchlightup.com', CLIENT = ['listing', 'dealsavers'].includes(file); // these two are for an agent, about a client
  const FROM = `This is an estimate from the numbers entered${['county', 'budget'].includes(file) ? '' : ' and sample pricing'}.`;
  const REALHEAD = CLIENT ? 'Your client can get real numbers at porchlightup.com' : 'Ready for real numbers?';
  const REALTEXT = CLIENT ? `${FROM} At porchlightup.com a buyer picks an actual home, and their income, savings and credit are verified. That is when they can rely on a price.` : `${FROM} At porchlightup.com you pick an actual home, and your income, savings and credit are verified. That is when you can rely on a price.`;
  const ANY = CLIENT ? 'A buyer can use any lender.' : 'You can use any lender.';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const shows = e => e.checkVisibility ? e.checkVisibility() : !!e.offsetParent;
  const text = e => e.textContent.replace(/\s+/g, ' ').trim();
  const usd = v => '$' + (+v).toLocaleString('en-US');

  function answer(el) {
    if (el.tagName === 'SELECT') return el.selectedOptions[0] ? text(el.selectedOptions[0]) : '';
    if (el.type === 'checkbox' || el.type === 'radio') return el.checked ? 'Yes' : 'No';
    const v = el.value.trim() || (el.placeholder && /^[\d.,]+$/.test(el.placeholder) ? el.placeholder : ''); if (!v) return 'Not entered';
    const sample = el.value.trim() ? '' : ' (sample)', box = el.closest('.money,.pctf'), lab = el.labels && el.labels[0] ? el.labels[0].textContent : '';
    if (el.type === 'number' && (box?.classList.contains('money') || /\(\$\)/.test(lab))) return usd(v) + sample;
    if (el.type === 'number' && (box?.classList.contains('pctf') || /\(%\)/.test(lab))) return v + '%' + sample;
    return v + sample;
  }
  function inputs() {
    const rows = [];
    document.querySelectorAll('aside.rail input, aside.rail select').forEach(el => {
      if (!shows(el) || el.type === 'range' || el.type === 'text' && !el.value) return;
      const l = el.labels && el.labels[0]; let name = l ? text(l).replace(/\s*\(([$%])\)\s*$/, '') : el.getAttribute('aria-label') || '';
      if (el.type === 'radio') { if (!el.checked) return; rows.push([el.closest('fieldset')?.querySelector('legend') ? text(el.closest('fieldset').querySelector('legend')) : 'Choice', name]); return; }
      if (name) rows.push([name, answer(el)]);
    });
    document.querySelectorAll('aside.rail [aria-pressed=true], .modes [aria-pressed=true]').forEach(b => { if (shows(b)) rows.push([b.parentElement.getAttribute('aria-label') || b.closest('.f')?.querySelector('label')?.textContent || 'Choice', text(b)]); });
    return rows;
  }
  function copy(el) {
    const c = el.cloneNode(true), A = [el, ...el.querySelectorAll('*')], B = [c, ...c.querySelectorAll('*')], drop = [];
    A.forEach((a, i) => { const b = B[i];
      if (a !== el && !(a instanceof SVGElement && a.tagName !== 'svg') && !/^(OPTION|OPTGROUP|SOURCE|BR|WBR|COL|COLGROUP)$/.test(a.tagName) && !shows(a)) return drop.push(b);
      if (/^(INPUT|SELECT)$/.test(a.tagName)) { const s = document.createElement('span'); s.textContent = a.type === 'checkbox' ? (a.checked ? '☑ ' : '☐ ') : a.type === 'range' ? '' : answer(a); b.replaceWith(s); }
      else if (a.tagName === 'TEXTAREA') { const d = document.createElement('div'); d.className = 'pre'; d.textContent = a.value; b.replaceWith(d); }
      else if (a.tagName === 'CANVAS') { const m = new Image(); m.src = a.toDataURL(); m.style.maxWidth = '100%'; b.replaceWith(m); }
      else if (a.tagName === 'BUTTON' || a.matches('a.btn,.btns,.printbar,.noprint,video,iframe')) drop.push(b);
    });
    drop.forEach(b => b.remove());
    c.querySelectorAll('[id]').forEach(b => { if (!b.closest('svg')) b.removeAttribute('id'); });
    c.removeAttribute('id'); c.removeAttribute('aria-live'); c.removeAttribute('style');
    return c;
  }
  function build() {
    let P = document.getElementById('plprint'); if (P) P.remove();
    const H = document.querySelector('.standalone h1,h1'), title = H ? text(H) : document.title;
    const level = document.querySelector('.levels [aria-selected=true] b'), rows = ONLY[file] ? [] : inputs();
    const date = new Date().toLocaleDateString('en-US', {year: 'numeric', month: 'long', day: 'numeric'});
    P = document.createElement('div'); P.id = 'plprint';
    P.innerHTML = `<header><b>keylight</b><span>${date}${level ? ' · ' + esc(text(level)) + ' level' : ''}</span></header><div class="ph1">${esc(title)}</div>
      ${PRIVATE[file] ? `<p class="pvt"><strong>${PRIVATE[file].replace(/^(.*?\.) /, '$1</strong> ')}</p>` : ''}
      ${rows.length ? `<div class="ph2">What was entered</div><dl class="pin">${rows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}<div class="pout"></div>`;
    const out = P.querySelector('.pout'), all = [...document.querySelectorAll(ONLY[file] || '.card,.panel')].filter(e => !e.closest('aside,.levels'));
    all.filter(e => shows(e) && !all.some(o => o !== e && o.contains(e)) && !e.matches('#notice,.foot,.noprint') && !e.querySelector('#src') && !/^Coming later/.test(text(e.querySelector('h2') || e))).forEach(e => { const c = copy(e); if (text(c).length > 25 && !(c.querySelectorAll('p,h2,h3,table,dl,ul,ol,svg,.hero-num,.kpi,.rows').length < 2 && !c.querySelector('table'))) out.append(c); });
    const foot = document.querySelector('#notice, div.foot'), end = document.createElement('div'); end.className = 'pend';
    end.innerHTML = (PRICED.includes(file) ? `<p><strong>${REALHEAD}</strong> ${REALTEXT} ${REAL.replace('https://', '')}. ${ANY}</p>` : '') + (foot ? foot.innerHTML : '') + `<p>Education and estimates only. Not a loan offer, an approval or a commitment to lend. Printed from Keylight, a free education site from Porchlight, on ${date}.</p><p>${LICENSE} Equal Housing Opportunity.</p>`;
    end.querySelectorAll('[id]').forEach(b => b.removeAttribute('id'));
    P.append(end); document.body.append(P);
  }
  document.head.insertAdjacentHTML('beforeend', `<style>
#plprint{display:none}
.printbar{display:flex;align-items:center;gap:8px 16px;flex-wrap:wrap;margin-top:16px}.printbar span{font-size:12px;line-height:1.4;color:var(--muted-foreground,var(--ink2))}
.realcta{margin-top:20px;padding:20px;border:1px solid var(--primary,#5048E5);border-radius:16px;background:transparent;color:var(--foreground,var(--ink));display:block}
.realcta b{display:block;font:500 20px/1.3 "Playfair Display",Georgia,serif;margin:0 0 6px}.realcta p{margin:0 0 14px;font-size:14px;line-height:1.5;max-width:68ch}
.realcta .go{display:inline-flex;align-items:center;justify-content:center;text-align:center;min-height:44px;padding:8px 24px;border-radius:999px;background:#5048E5;color:#fff;font:500 16px/1.25 var(--font-body,var(--font));text-decoration:none}
.realcta .go:hover{background:#3F37C9}.realcta .go:focus-visible{outline:2px solid var(--primary,#5048E5);outline-offset:3px}
.realcta small{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:13px;line-height:1.5;margin-top:10px;color:var(--muted-foreground,var(--ink2))}.realcta small a{color:inherit}
.printbar button{font:500 16px/1 var(--font-body,var(--font));min-height:44px;padding:8px 24px;border-radius:999px;border:1px solid var(--border,var(--line));background:transparent;color:var(--foreground,var(--ink));cursor:pointer}
.printbar button:hover{background:var(--muted,var(--accent-soft))}
@media print{
  @page{margin:.6in}
  html{color-scheme:light!important}body{background:#fff!important;padding:0!important;margin:0!important;display:block!important}
  body>*:not(#plprint){display:none!important}
  #plprint{display:block;color:#141413;font:400 11px/1.45 Poppins,system-ui,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  #plprint header{display:flex;align-items:center;gap:8px;border-bottom:1px solid #DBD8D1;padding:0 0 8px;margin:0 0 12px;font-size:15px}#plprint header span{margin-left:auto;font-size:11px}
  #plprint header img{border-radius:7px}
  #plprint .ph1{font:500 24px/1.2 "Playfair Display",Georgia,serif;margin:0 0 8px}#plprint .ph2{font-weight:600;font-size:12px;margin:8px 0 4px}
  #plprint .pvt{border:1px solid #5048E5;border-radius:8px;padding:6px 10px;margin:0 0 8px}
  #plprint .pin{columns:2;column-gap:24px;margin:0 0 12px}#plprint .pin div{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #EBE8E0;padding:2px 0;break-inside:avoid}#plprint .pin dt{color:#696159}#plprint .pin dd{margin:0;text-align:right;font-weight:500}
  #plprint .pout{display:block}#plprint .pout>*{display:block!important;border:0!important;border-top:1px solid #DBD8D1!important;border-radius:0!important;box-shadow:none!important;background:none!important;padding:10px 0!important;margin:0!important;grid-template-columns:none}
  #plprint tr:first-child{break-after:avoid}#plprint tr,#plprint li,#plprint .kpi,#plprint .option,#plprint .kpis,#plprint svg,#plprint .rows>*{break-inside:avoid}#plprint .gloss{font-size:inherit!important}
  #plprint .pout h2,#plprint .pout h3{font-size:14px;margin:0 0 4px;break-after:avoid}#plprint .hero-num{font-size:26px!important;line-height:1.2}#plprint .lead-line{font-size:12px}
  #plprint p,#plprint li,#plprint td,#plprint th,#plprint span,#plprint dt,#plprint dd{font-size:11px;line-height:1.45}#plprint header span{line-height:1}
  #plprint table{width:100%}#plprint td,#plprint th{padding:3px 6px 3px 0}#plprint .scroll{overflow:visible}#plprint svg{max-width:100%;max-height:2.6in}#plprint .pre{white-space:pre-wrap;font-size:12px}
  #plprint a{color:inherit;text-decoration:none}#plprint .pend{border-top:1px solid #DBD8D1;padding-top:8px;break-inside:avoid}#plprint .pend p,#plprint .pend a{font-size:9px;color:#696159;margin:0 0 4px}
}</style>`);
  addEventListener('beforeprint', build);

  function start() {
    const mains = [...document.querySelectorAll('main')];
    (mains.length > 1 ? mains : [document]).forEach(place);
  }
  function real(root, bar) {
    const make = () => { const d = document.createElement('div'); d.className = 'realcta noprint'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', REALHEAD);
      d.innerHTML = `<b>${REALHEAD}</b><p>${REALTEXT}</p><a class="go" href="${REAL}" target="_blank" rel="noopener">Get real numbers at porchlightup.com</a><small><span>${ANY}</span><a href="index.html#figures" data-go="figures">The numbers behind this tool</a></small>`; return d; };
    const q = x => document.querySelector(x);
    if (file === 'calculator') { q('#hCards').after(make()); q('#modeCash .by').closest('section').after(make()); }
    else if (file === 'rentbuy') q('#verdict').closest('section').append(make());
    else if (file === 'county') q('#tax').closest('section').append(make());
    else bar.before(make());
  }
  function place(root) {
    const bar = document.createElement('div'); bar.className = 'printbar noprint';
    bar.innerHTML = '<button type="button">Print or save</button><span role="status">Opens your print window, where you can also save a PDF. Nothing is sent to us.</span>';
    const live = [...root.querySelectorAll('section[aria-live]')].find(s => s.querySelector('.hero-num,.price,table,.kpis')), foot = document.querySelector('#notice, div.foot');
    if (live && file !== 'calculator' && !document.getElementById('stage')) live.append(bar); else foot.before(bar);
    if (PRICED.includes(file)) real(root, bar);
    const stage = document.getElementById('stage');
    if (stage) { const see = () => { bar.hidden = !stage.querySelector('[data-do=retry],[data-do=level],[data-do=again]'); bar.style.display = bar.hidden ? 'none' : ''; }; see(); new MutationObserver(see).observe(stage, {childList: true, subtree: true}); }
    bar.querySelector('button').addEventListener('click', () => {
      let went = false; addEventListener('beforeprint', () => { went = true; }, {once: true});
      try { window.print(); } catch (e) {}
      setTimeout(() => { if (!went) { build(); bar.querySelector('span').textContent = 'Printing is blocked where this page is showing. It works once the site is on its own address.'; } }, 400);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
