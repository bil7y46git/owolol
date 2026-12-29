{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const plain = h => { const d = document.createElement('div'); d.innerHTML = h.replace(/<span class="srcs">.*?<\/span>/g, '').replace(/<\/(p|li|td|th|h\d)>/g, ' $&'); return d.textContent.replace(/\s+/g, ' ').trim(); };
  const norm = s => ' ' + s.toLowerCase().replace(/[’']/g, '').replace(/ percent\b/g, '%').replace(/[^a-z0-9%$.]+/g, ' ').replace(/\.(?!\d)/g, '').replace(/\s+/g, ' ').trim() + ' ';
  const {TOOLS, GOALS} = window.PLIndex, G = window.GUIDE;
  const SAME = [['realtor', 'realtors', 'broker', 'agent'], ['interest rate', 'interest rates', 'mortgage rate', 'mortgage rates', 'rate'], ['cosigner', 'cosign', 'co signer', 'co sign', 'co borrower'], ['roommate', 'boarder'],
    ['self employed', 'freelance', 'freelancer', '1099', 'business owner', 'gig work'], ['pre approval', 'preapproval', 'preapproved', 'pre approved'], ['bank statement', 'bank statements', 'statements'], ['student loan', 'student loans', 'student debt'],
    ['heirs', 'inherit', 'inheritance', 'step up in basis'], ['kids', 'children', 'child'], ['duplex', 'triplex', 'fourplex', 'multi unit', 'two to four units'], ['condo', 'condominium', 'condos'], ['fixer upper', 'fixer', 'renovation loan'],
    ['rent vs buy', 'rent or buy', 'renting versus buying'], ['afford', 'affordability', 'how much house', 'how much home'], ['cash gift', 'gift money', 'gift'], ['parents help', 'family money', 'gift'], ['good faith deposit', 'escrow deposit', 'earnest money', 'deposit'], ['foreclosure', 'miss a payment', 'cannot make a payment'], ['tax deduction', 'write off', 'tax benefits'], ['repairs', 'maintenance', 'upkeep']]
    .concat((window.GLOSSARY || []).map(t => [t.t.replace(/\s*\(.*\)/, ''), ...(t.t.match(/\((.*)\)/)?.slice(1) || []), ...t.aka, ...t.mark])).map(g => [...new Set(g.map(x => norm(x).trim()))].filter(Boolean));
  const STOP = new Set('a an and are as at be by can could do does for from get have how i if in is it me my of on or our should so that the this to was we what when where which who will with would you your vs about need much'.split(' '));

  let docs = null;
  function build() {
    const D = (kind, title, body, href, o = {}) => ({kind, title, href, say: o.say || '', gq: o.gq, jump: o.jump, term: o.term, T: norm(title), K: norm(o.keys || ''), B: norm(body)});
    docs = [
      ...(window.GLOSSARY || []).map(t => D('term', t.t, t.say, '#glossary', {say: t.say, term: t.k, keys: t.aka.join(' ')})),
      ...G.sections.flatMap(s => [D('guide', s.title, s.brief.map(b => b[1]).join(' '), '#' + s.slug, {say: s.brief[0][1], keys: s.short + ' part ' + s.n}),
        ...s.questions.map(q => { return D('guide', q.q, plain(q.html), '#' + s.slug, {gq: q.id, say: plain(q.html.replace(/<table>.*?<\/table>/gs, ' '))}); })]),
      ...GOALS.flatMap(g => g.list.map(s => D('strategy', s[1], [s[2], s[3], s[4]].join(' '), '#strategies', {jump: 's-' + s[0], say: s[2], keys: g.name}))),
      ...TOOLS.map(t => D('tool', t.name, [t.h, t.lead, t.blurb].filter(Boolean).join(' '), '#' + t.id, {say: t.blurb})),
      ...[['Homebuying terms, in plain words', 'glossary', 'What each mortgage and homebuying word means.', 'glossary definitions dictionary jargon'], ['Buying strategies', 'strategies', 'Ways to lower the payment, the cash or the total cost, by goal.', 'strategy'], ['For real estate agents', 'for-agents', 'Free tools and training for agents.', 'realtor listing training scripts'],
        ['Free class', 'free-class', 'One hour, on Zoom or in person.', 'workshop seminar zoom'], ['The numbers behind our tools', 'figures', 'Every starting figure, where it comes from, and which are our estimates.', 'assumptions defaults sources rate estimate figures'], ['Listing coverage map', 'coverage', 'Which California counties the home search covers.', 'mls crmls counties map'], ['Get started', 'get-started', 'Go to porchlightup.com, or ask for a private follow-up.', 'contact apply application loan advisor talk to someone'],
        ['Checklist: Get ready', 'checklist-get-ready', 'One page to print: money, credit, papers and approval.', 'print documents prepare'], ['Checklist: Buy', 'checklist-buy', 'One page to print: from choosing a home to signing.', 'print escrow offer'], ['Checklist: Think long term', 'checklist-long-term', 'One page to print: care, taxes and passing it on.', 'print maintenance'], ['My numbers', 'account', 'The results from the tools you have used, on your device.', 'saved results'], ['Services marketplace', 'services', 'Inspectors, insurance, movers and more.', 'inspector movers contractor'], ['Accessibility', 'accessibility', 'What we tested, what does not work well yet, and how to tell us about a problem.', 'screen reader keyboard disability blind vision contrast'], ['Sources', 'sources', 'Where the facts on this site come from.', ''], ['Terms and disclosures', 'terms', 'What the tools can and cannot tell you.', 'legal license privacy disclaimer']]
        .map(([t, id, say, keys]) => D('page', t, say, '#' + id, {say, keys})),
    ];
  }
  function parse(q) {
    let s = norm(q); const sets = [];
    const known = SAME.flatMap(g => g.map(p => [p])).sort((a, b) => b[0].length - a[0].length);
    for (const [p] of known) if (p.length > 1 && s.includes(' ' + p + ' ') && (p.includes(' ') || !STOP.has(p))) {
      s = s.replace(' ' + p + ' ', '  '); const alts = new Set(SAME.filter(g => g.includes(p)).flat()); sets.push({main: p, alts: [...alts].filter(x => x !== p)});
    }
    s.split(' ').filter(Boolean).forEach((w, i, all) => { if (!STOP.has(w) || (all.length === 1 && !sets.length)) sets.push({main: w.length > 4 ? w.replace(/(ies|es|s|ing|ed)$/, '') : w, alts: []}); });
    return sets;
  }
  const hit = (text, w, whole) => { const i = text.indexOf(' ' + w); return i < 0 ? 0 : !whole || text[i + 1 + w.length] === ' ' ? 1 : w.length < 4 ? 0 : 1; };
  function score(d, sets, q) {
    let sum = 0, met = 0;
    for (const {main, alts} of sets) {
      const one = (w, f) => Math.max(hit(d.T, w, f < 1) * 10, hit(d.K, w, f < 1) * 6, hit(d.B, w, f < 1) * 2) * f;
      const v = Math.max(one(main, 1), ...alts.map(a => one(a, 0.8)));
      if (v) { met++; sum += v; }
    }
    if (d.T.includes(q)) sum += 8; if (d.T === q) sum += 10;
    if (d.kind === 'term' && sum >= 8) sum += 4;
    return [met, sum];
  }
  function find(text) {
    docs || build();
    const sets = parse(text), q = norm(text); if (!sets.length) return [];
    const all = docs.map(d => { const [met, s] = score(d, sets, q); return {d, met, s}; }).filter(r => r.s);
    const full = all.filter(r => r.met === sets.length);
    const use = full.length ? full : sets.length > 1 ? all.filter(r => r.met >= Math.max(1, sets.length - 1) && r.s >= 6) : [];
    use.sort((a, b) => b.s - a.s); use.sets = sets; return use;
  }
  function snip(d, sets) {
    const say = d.say; if (say.length <= 150) return say;
    const low = say.toLowerCase(); let at = -1;
    if (d.gq) for (const {main, alts} of sets) for (const w of [main, ...alts]) { const m = low.search(new RegExp('\\b' + w.replace(/[.$]/g, '\\$&').replace(/ /g, '[^a-z0-9]+'))); if (m >= 0 && at < 0) at = m; }
    let from = at > 110 ? Math.max(say.lastIndexOf('. ', at) + 2, at - 70) : 0; if (from > 0 && say[from - 2] !== '.') from = say.indexOf(' ', from) + 1;
    return (from && say[from - 2] !== '.' ? '… ' : '') + say.slice(from, say.lastIndexOf(' ', from + 150)).replace(/[,;:]$/, '') + ' …';
  }
  const KIND = {term: ['Terms', 3], guide: ['Guide answers', 7], strategy: ['Strategies', 4], tool: ['Tools', 4], page: ['Pages', 3]};
  const ELSE = '<div class="btns"><a class="btn outline" href="#ready">The guide</a><a class="btn outline" href="#strategies">Strategies</a><a class="btn outline" href="#calculators">Tools</a></div>';
  document.body.insertAdjacentHTML('beforeend', `<dialog class="find" id="find" aria-labelledby="findLabel"><div class="findtop"><label id="findLabel" for="findBox">Search the guide, strategies and tools</label><button type="button" class="findx" id="findClose" aria-label="Close search">×</button>
    <input id="findBox" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="Try gift money, PMI or closing costs" aria-describedby="findNote"></div>
    <p class="sr" id="findCount" role="status"></p><div class="findout" id="findOut"></div><p class="caption" id="findNote">Search runs on this page. What you type is not sent or saved.</p></dialog>`);
  const dlg = $('find'), box = $('findBox'), out = $('findOut');
  let said;
  function show() {
    const text = box.value.trim(); clearTimeout(said);
    if (text.length < 2) { out.innerHTML = `<p class="muted">Search by a word or a question.</p>${ELSE}`; $('findCount').textContent = ''; return; }
    const R = find(text);
    if (!R.length) out.innerHTML = `<h3>Nothing found for “${esc(text)}”</h3><p class="muted">Try a shorter word, or start from one of these.</p>${ELSE}`;
    else {
      const by = {}; R.forEach(r => (by[r.d.kind] ||= []).push(r));
      out.innerHTML = Object.keys(by).sort((a, b) => by[b][0].s - by[a][0].s).map(k => `<h3>${KIND[k][0]}</h3><ul>${by[k].slice(0, KIND[k][1]).map(({d}) =>
        `<li><a href="${d.href}"${d.gq ? ` data-gq="${d.gq}"` : ''}${d.jump ? ` data-jump="${d.jump}"` : ''}${d.term ? ` data-term-go="${d.term}"` : ''}><b>${esc(d.title)}</b><span>${esc(snip(d, R.sets))}</span></a></li>`).join('')}</ul>`).join('');
    }
    const n = out.querySelectorAll('li').length;
    said = setTimeout(() => { $('findCount').textContent = n ? `${n} result${n === 1 ? '' : 's'}` : 'Nothing found'; }, 500);
    out.scrollTop = 0;
  }
  box.addEventListener('input', show);
  document.querySelectorAll('[data-find]').forEach(b => b.addEventListener('click', () => { show(); dlg.showModal(); box.focus(); box.select(); }));
  $('findClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('a')) dlg.close(); });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); dlg.close(); return; } // a search field would only clear itself
    const list = [...out.querySelectorAll('a')], i = list.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && list.length) { e.preventDefault(); list[Math.min(i + 1, list.length - 1)].focus(); }
    else if (e.key === 'ArrowUp' && i >= 0) { e.preventDefault(); (i ? list[i - 1] : box).focus(); }
    else if (e.key === 'Enter' && e.target === box) { e.preventDefault(); const a = out.querySelector('li a'); if (a) a.click(); }
  });
  window.PLSearch = {find, docs: () => { docs || build(); return docs; }};
}
