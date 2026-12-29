window.PLShare = (() => {
  const S = window.PLSite, P = window.PLPages, on = !!(S.base && S.live);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const FIGURE = /\d\s*%|\d+ percent|\$\s*\d/i; // a rate, payment or percentage never goes in a share
  const ICON = {
    Facebook: '<path d="M14 8.5h2.5V5H14c-2.5 0-4 1.6-4 4v2H7.5v3.5H10V21h3.5v-6.5h2.7l.6-3.5h-3.3V9.300c0-.5.2-.8.5-.8z" fill="currentColor"/>',
    X: '<path d="M4 4l16 16M20 4L4 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    Email: '<path d="M3.5 6h17v12h-17zM4 6.500l8 6.5 8-6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'};
  const address = (route, at) => S.base.replace(/\/$/, '') + '/' + (P[route][0] ? P[route][0] + '/' : '') + (at ? '#' + at : '');
  function links(route, at, title, line) {
    const page = P[route], t = title && !FIGURE.test(title) ? title : page[1], l = title && t === title ? line : page[2];
    const u = encodeURIComponent, url = address(route, at);
    const to = {Facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + u(url),
      X: 'https://x.com/intent/tweet?text=' + u(`${t}${/[.?!]$/.test(t) ? '' : '.'} ${l}`) + '&url=' + u(url),
      Email: 'mailto:?subject=' + u(t) + '&body=' + u(`${l}\n\n${url}`)};
    return Object.entries(to).map(([n, href]) => { const say = `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>${n}`;
      return on ? `<a class="btn outline small" href="${esc(href)}"${n === 'Email' ? '' : ' target="_blank" rel="noopener noreferrer"'}>${say}${n === 'Email' ? '' : '<span class="sr"> (opens in a new tab)</span>'}</a>` : `<button type="button" class="btn outline small" disabled>${say}</button>`; }).join('');
  }
  const note = on ? 'Shares only this page’s address and title, never your numbers.' : 'Sharing turns on when this site is public.';
  return {on,
    row: route => P[route] ? `<div class="sharerow noprint" role="group" aria-label="Share this page"><span class="lab">Share this page</span>${links(route)}<span class="caption">${note}</span></div>` : '',
    one: (route, at, what, title, line) => `<details class="shareone noprint"><summary>Share this ${what}<span class="sr">: ${esc(title)}</span></summary><div class="sharerow">${links(route, at, title, line)}<span class="caption">${note}</span></div></details>`};
})();
