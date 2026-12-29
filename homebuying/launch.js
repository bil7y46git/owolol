(() => {
  const P = window.PLPages, S = window.PLSite, base = new URL(document.baseURI), root = base.pathname;
  const byPath = Object.fromEntries(Object.entries(P).map(([r, p]) => [p[0], r]));
  const path = () => { const p = location.pathname; return p.startsWith(root) ? p.slice(root.length).replace(/index\.html$/, '').replace(/\/$/, '') : ''; };
  const now = () => byPath[path()] || 'home';
  const rel = (r, at) => (P[r][0] ? P[r][0] + '/' : './') + (at ? '#' + at : '');
  const full = (r, at) => new URL(rel(r, at), base).href;
  const id = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return ''; } };
  if (now() === 'home' && id() !== 'home' && P[id()]) history.replaceState(null, '', full(id()));
  document.getElementById('main').innerHTML = window.PLViews;

  function fix(a) {
    const h = a.getAttribute('href'); if (!h || h[0] !== '#' || !P[h.slice(1)]) return;
    const r = a.dataset.to = h.slice(1), d = a.dataset;
    a.setAttribute('href', rel(r, d.gq ? 'q-' + d.gq : d.termGo ? 't-' + d.termGo : d.jump));
  }
  const all = n => { if (n.nodeType !== 1) return; if (n.matches('a[href^="#"]')) fix(n); n.querySelectorAll('a[href^="#"]').forEach(fix); };
  all(document.body);
  new MutationObserver(list => list.forEach(m => m.type === 'attributes' ? m.target.matches('a') && fix(m.target) : m.addedNodes.forEach(all))).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['href']});

  let open = () => {};
  addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href]'); if (!a || (a.target && a.target !== '_self')) return;
    if (a.dataset.to) { e.preventDefault(); history.pushState(null, '', a.href); open(); return; }
    const u = new URL(a.href), here = a.getAttribute('href')[0] === '#' || u.origin === location.origin && u.pathname === location.pathname;
    const el = here && u.hash && document.getElementById(u.hash.slice(1)); if (!el) return;
    e.preventDefault(); el.scrollIntoView(); if (el.tabIndex < 0) el.tabIndex = -1; el.focus({preventScroll: true});
  });
  window.PLNav = {
    now, same: a => a.dataset.to === now(),
    go: r => { history.pushState(null, '', full(r)); open(); },
    listen: f => { open = f; addEventListener('popstate', f); },
    at: () => { const r = now(), i = id(); return !i ? {} : r === 'glossary' && i.startsWith('t-') ? {term: i.slice(2)} : i.startsWith('q-') ? {gq: i.slice(2)} : {jump: i}; },
    done: r => {
      const set = (q, a, v) => { const e = document.querySelector(q); if (e) e.setAttribute(a, v); };
      set('link[rel=canonical]', 'href', S.base + '/' + rel(r).replace('./', '')); set('meta[name=description]', 'content', P[r][2]);
    },
  };
})();
