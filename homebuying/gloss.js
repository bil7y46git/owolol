window.PLGloss = (() => {
  const embedded = window.self !== window.top && !window.GUIDE;
  const send = m => { try { parent.postMessage(m, '*'); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const terms = window.GLOSSARY || [], byKey = Object.fromEntries(terms.map(t => [t.k, t]));
  const words = terms.flatMap(t => t.mark.map(m => [m, t.k])).sort((a, b) => b[0].length - a[0].length);
  const word = {}; words.forEach(([m, k]) => { word[m.toLowerCase()] = k; });
  const RX = new RegExp('(?<![\\w-])(' + words.map(([m]) => m.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')).join('|') + ')(?![\\w-]*\\w)', 'gi');
  const exact = new Set(words.map(w => w[0]).filter(m => /^[A-Z0-9-]{2,5}s?$/.test(m)));
  const SKIP = 'a,button,label,summary,select,textarea,input,h1,h2,h3,h4,th,dt,legend,svg,script,style,nav,.gloss,.glosspop,.badge,.crumbs,.eyebrow,.noglo,[contenteditable],[role=tab],[data-copy],.sheet,#calcPrint,#notice,.checked,.printbar,.notice,.toc,.secnav';
  document.head.insertAdjacentHTML('beforeend', `<style>
.gloss{text-decoration:underline dotted;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:var(--primary,#5048E5);cursor:pointer}
.gloss:hover,.gloss[aria-expanded=true]{color:var(--primary,#5048E5)}
.gloss:focus-visible{outline:2px solid var(--primary,#5048E5);outline-offset:2px;border-radius:4px}
.glosspop{position:absolute;z-index:60;width:min(320px,calc(100vw - 32px));background:var(--surface,#fff);color:var(--foreground,var(--ink,#141413));border:1px solid var(--border,var(--line,#DBD8D1));border-radius:12px;box-shadow:0 8px 32px rgb(20 20 19 / .16);padding:16px;font:400 14px/1.5 var(--font-body,var(--font,system-ui));text-align:left;outline:none}
.glosspop b{display:block;font-size:14px;font-weight:600;padding-right:36px;margin-bottom:4px}.glosspop p{margin:0 0 8px}.glosspop .go{display:flex;gap:16px;flex-wrap:wrap;margin:0}
.glosspop .go a{color:var(--primary,#5048E5);padding:4px 0}.glosspop button{position:absolute;top:4px;right:4px;width:40px;height:40px;border:0;border-radius:999px;background:none;color:inherit;font-size:20px;line-height:1;cursor:pointer}
@media print{.gloss{text-decoration:none;color:inherit}.glosspop{display:none}}</style>`);
  const shows = e => e.checkVisibility ? e.checkVisibility({visibilityProperty: true}) : !!e.offsetParent;
  function scan(root) {
    if (!root || !terms.length) return;
    const done = new Set([...root.querySelectorAll('.gloss')].filter(shows).map(e => e.dataset.term));
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), hits = [];
    for (let n; (n = walk.nextNode());) {
      if (n.data.length < 3 || !/[a-z]/i.test(n.data)) continue;
      const p = n.parentElement; let ok = null;
      RX.lastIndex = 0;
      for (let m; (m = RX.exec(n.data));) {
        const w = m[1], k = word[w.toLowerCase()];
        if (/Desktop $/.test(n.data.slice(0, m.index)) || /^ Guide\b/.test(n.data.slice(m.index + w.length))) continue; // part of a name
        if (done.has(k) || [...exact].some(x => x.toLowerCase() === w.toLowerCase()) && !exact.has(w)) continue;
        if (ok === null) ok = !!p && !p.closest(SKIP) && shows(p);
        if (!ok) break;
        done.add(k); hits.push([n, m.index, w, k]);
      }
    }
    hits.reverse().forEach(([n, i, w, k]) => {
      const rest = n.splitText(i); rest.splitText(w.length);
      const s = document.createElement('span'); s.className = 'gloss'; s.dataset.term = k; s.tabIndex = 0;
      s.setAttribute('role', 'button'); s.setAttribute('aria-haspopup', 'dialog'); s.setAttribute('aria-expanded', 'false');
      rest.replaceWith(s); s.append(rest);
    });
  }

  let pop = null, from = null;
  function close(back) {
    if (!pop) return; pop.remove(); pop = null;
    from.setAttribute('aria-expanded', 'false'); if (back && from.isConnected) from.focus({preventScroll: true}); from = null;
  }
  function open(el) {
    const same = from === el; close(); if (same) return;
    const t = byKey[el.dataset.term]; if (!t) return;
    const base = window.GUIDE ? '' : 'index.html';
    from = el; el.setAttribute('aria-expanded', 'true');
    pop = document.createElement('div'); pop.className = 'glosspop'; pop.tabIndex = -1;
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'What this means: ' + t.t);
    pop.innerHTML = `<b>${esc(t.t)}</b><p>${esc(t.say)}</p><p class="go"><a href="${base}#${t.part}" data-gq="${t.q}" data-go="${t.part}">Read the full answer</a><a href="${base}#glossary" data-go="glossary">All terms</a></p><button type="button" aria-label="Close">×</button>`;
    document.body.append(pop);
    const r = el.getClientRects()[0] || el.getBoundingClientRect(), b = document.body.getBoundingClientRect(), pos = getComputedStyle(document.body).position !== 'static';
    const ox = pos ? b.left : -scrollX, oy = pos ? b.top : -scrollY, vw = document.documentElement.clientWidth;
    pop.style.left = Math.max(16, Math.min(r.left, vw - pop.offsetWidth - 16)) - ox + 'px';
    const page = embedded ? b.bottom : innerHeight, below = r.bottom + 8 + pop.offsetHeight <= page || r.top - 8 - pop.offsetHeight < (embedded ? b.top : 0);
    pop.style.top = (below ? r.bottom + 8 : r.top - 8 - pop.offsetHeight) - oy + 'px';
    pop.focus({preventScroll: true});
  }
  document.addEventListener('click', e => {
    const g = e.target.closest('.gloss');
    if (g) { e.preventDefault(); open(g); return; }
    if (pop && pop.contains(e.target)) {
      const a = e.target.closest('a');
      if (a && embedded) { e.preventDefault(); e.stopImmediatePropagation(); send({go: a.dataset.go, gq: a.dataset.gq || null}); }
      if (a || e.target.closest('button')) setTimeout(() => close(!a));
      return;
    }
    close();
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && pop) { e.stopPropagation(); close(true); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('gloss')) { e.preventDefault(); open(e.target); }
  }, true);
  document.addEventListener('focusin', e => { if (pop && !pop.contains(e.target) && e.target !== from) close(); });
  if (!window.GUIDE) {
    let t; const again = () => { clearTimeout(t); t = setTimeout(() => { if (!pop) scan(document.body); }, 250); };
    const start = () => { again(); new MutationObserver(m => { if (m.some(x => [...x.addedNodes].some(n => n.nodeType === 1 && !/gloss/.test(n.className)))) again(); }).observe(document.body, {childList: true, subtree: true}); document.addEventListener('click', again); };
    if (document.readyState === 'complete') start(); else addEventListener('load', start);
  }
  return {scan, close};
})();
