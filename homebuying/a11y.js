(() => {
  const shows = e => e.checkVisibility ? e.checkVisibility() : !!e.offsetParent;
  const text = e => e ? e.textContent.replace(/\s+/g, ' ').trim() : '';
  function boxes() {
    document.querySelectorAll('.scroll,.scrollx').forEach(b => {
      const over = shows(b) && (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1);
      if (over && !b.hasAttribute('tabindex')) {
        const h = b.closest('section,.card,article,.band'), t = text(b.querySelector('caption') || (h && h.querySelector('h2,h3,h4')));
        b.tabIndex = 0; b.setAttribute('role', 'region'); b.setAttribute('aria-label', (t ? t + ': table' : 'Table') + ', scrolls'); b.dataset.scrolls = 1;
      } else if (!over && b.dataset.scrolls) { ['tabindex', 'role', 'aria-label', 'data-scrolls'].forEach(k => b.removeAttribute(k)); }
    });
  }
  function results() {
    const file = location.pathname.split('/').pop().replace('.html', ''), live = [...document.querySelectorAll('[aria-live]')].filter(e => !e.closest('[role=status]') && e.id !== 'covAns');
    if (!live.length || file === 'quiz') return;
    const PICK = {calculator: '#hCards .card,#modeCash .need', rentbuy: '#verdict', optimizer: '#plans .plan', afford: '.hero-num,.lead-line,.hero-num+p'}[file] || '.hero-num,.lead-line,#verdict';
    live.forEach(e => e.setAttribute('aria-live', 'off')); // kept as a marker: print.js looks for it
    const out = document.createElement('p'); out.setAttribute('role', 'status'); out.className = 'a11ysay noprint'; document.body.append(out);
    const say = () => [...document.querySelectorAll(PICK)].filter(shows).slice(0, 3).map(e => { const c = e.previousElementSibling; return (e.matches('.hero-num') && c && c.matches('.caption,.label,.eyebrow') && shows(c) ? text(c) + ': ' : '') + (e.matches('.plan') ? [...e.children].slice(0, 3).map(text).join(', ') : text(e)); }).filter((x, i, all) => x && all.indexOf(x) === i).join('. ').replace(/([.?!])\. /g, '$1 ').slice(0, 360);
    let was = say(), t, used = false;
    const later = () => { used = true; clearTimeout(t); t = setTimeout(() => { const now = say(); if (now && now !== was) { was = now; out.textContent = now; } }, 900); };
    addEventListener('input', later); addEventListener('change', later);
    addEventListener('click', e => { if (e.target.closest('button,label')) later(); });
  }

  document.head.insertAdjacentHTML('beforeend', '<style>.a11ysay{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0;bottom:0}[data-scrolls]:focus-visible{outline:2px solid #5048E5;outline-offset:2px}</style>');
  const start = () => {
    if (!window.GUIDE) results();
    let t; const again = () => { clearTimeout(t); t = setTimeout(boxes, 200); };
    again(); addEventListener('resize', again); document.addEventListener('click', again); document.addEventListener('input', again); addEventListener('hashchange', again);
    new MutationObserver(again).observe(document.body, {childList: true, subtree: true});
  };
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
  if (!window.__tabKeys) { window.__tabKeys = 1; document.addEventListener('keydown', e => {
    const t = e.target.closest && e.target.closest('[role=tablist] [role=tab]'); if (!t || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    const tabs = [...t.closest('[role=tablist]').querySelectorAll('[role=tab]')], i = tabs.indexOf(t);
    const to = tabs[e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    e.preventDefault(); to.focus(); if (to.tagName === 'BUTTON') to.click(); }); }
})();
