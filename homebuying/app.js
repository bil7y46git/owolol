{
  const G = window.GUIDE;
  const $ = id => document.getElementById(id);
  const NAV = window.PLNav || {now: () => location.hash.slice(1), go: h => { location.hash = h; }, same: a => location.hash === a.getAttribute('href'), listen: f => addEventListener('hashchange', f)};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  let CONTACT = 'hello@porchlightup.com'; // the admin panel can change it
  const bySlug = Object.fromEntries(G.sections.map(s => [s.slug, s]));
  const PIC = {'front-porch': 'A green older home with a wide front porch and a deep lawn in Los Angeles, California', 'spanish-glendale': 'A white Spanish style home with an arched window and agave plants in Glendale, California', 'blue-eichler': 'A mid-century Eichler home with blue garage doors in San Mateo, California',
    'desert-palms': 'A mid-century home among tall palms, with a rocky hillside behind it, in Palm Springs, California', 'white-tudor': 'A black and white Tudor style home with a brick driveway in Los Angeles, California', 'brick-tudor': 'A brick Tudor style home under a deep blue sky in Los Angeles, California', 'sunset-street': 'A suburban street with palm trees at sunset in Oceanside, California',
    'gray-eichler': 'A single-story 1967 Eichler home with a gray metal roof in Sunnyvale, California', 'craftsman-era': 'A large two-story Craftsman-era home behind a brick and iron fence in Los Angeles, California', 'spanish-1930s': 'A white 1930s Spanish style home with a wood balcony, a tile roof and a green lawn in Los Angeles, California',
    'desert-modern': 'A low, white mid-century home with palms and mountains behind it in Palm Springs, California', 'sf-skyline': 'Victorian row houses in front of the San Francisco skyline', 'manufactured-homes': 'The roofs of a manufactured home community in Orange County, California', keys: 'A house key on a house-shaped key ring, left in a white front door lock'};
  const PHOTO = {ready: 'front-porch', mortgage: 'spanish-glendale', 'pay-income': 'blue-eichler', 'self-employed-income': 'desert-palms', certainty: 'brick-tudor', process: 'keys', agents: 'craftsman-era', pitfalls: 'gray-eichler', timing: 'sunset-street', wealth: 'white-tudor', risks: 'desert-modern', myths: 'spanish-1930s', tools: 'sf-skyline'};
  const BY = 'Keylight is a free education site from Porchlight. '; // on every page that prints alone
  const FOOTER = 'Kupono Inc. dba Porchlight, NMLS #2734514, DRE #02341125. David Wells, NMLS #2528751, DRE #02229537. nmlsconsumeraccess.org. Loans made or arranged pursuant to a California Financing Law license, License #60DBO-209937. Porchlight is a licensed mortgage broker, not a lender. Loans are made by Embed Lending dba Pylon, NMLS #2324627. This is not a commitment to lend. Equal Housing Opportunity.';
  const TOOLS = [
    {id: 'quiz', file: 'quiz.html', group: 'start', name: 'Homebuyer quiz', h: 'How well do you know homebuying?', lead: 'Short situations, plain answers, and a reading list built from what you miss. Three levels of eleven questions. It asks nothing about you.', blurb: 'Thirty-three short situations on price, cash, income, letters and offers, with a reading list built from what you miss.', limits: 'Checks general knowledge only. It is not a readiness score and says nothing about whether a loan would be approved.', agent: 'Send it to a buyer before you first meet. What they miss is what to talk about.'},
    {id: 'calculator', group: 'start', name: 'How much home can I afford?', blurb: 'Cash and payment first, then debt-to-income, loan type, points and mortgage insurance strategy.', limits: 'An estimate on sample pricing. A lender may approve more or less.'},
    {id: 'rent-or-buy', group: 'start', name: 'Rent or buy?', blurb: 'Every cost of owning against renting, what a home means to you, and the tax rules at sale and for heirs.', limits: 'Growth, rent and investment returns are assumptions. Nobody can predict them. Tax results depend on your return.'},
    {id: 'budget', file: 'budget.html', group: 'start', name: 'Budget and comfortable payment', h: 'What payment fits your life?', lead: 'Start from your take-home pay and what you really spend. See a house payment that leaves you room, and how it compares with what a lender may allow.', blurb: 'Take-home pay in, spending out, and a house payment you choose, not a lender.', limits: 'Based only on what you enter. It is your own comfort level, not a credit decision.', agent: 'Ask buyers to do this before the first tour, so the price range starts from their life.'},
    {id: 'wait', file: 'wait.html', group: 'plan', name: 'Buy now or wait?', h: 'Buy now or wait?', lead: 'See how long a bigger down payment would take while prices and rent move, and how the two choices compare after the years you pick.', blurb: 'How long 5, 10, 15 or 20% down would take, and what waiting could cost or save.', limits: 'Prices, rents and rates are your assumptions, not forecasts. Money only, not advice to buy or wait.', agent: 'Use it with a buyer who thinks they need 20% first. It shows waiting fairly, including when it wins.'},
    {id: 'my-rate', file: 'rate.html', group: 'loan', name: 'Why is that not my rate?', h: 'Why is that not my rate?', lead: 'The rate in the news describes a model borrower and a typical house. Turn four dials, the home, how you will use it, your credit and your down payment, and see an estimate of how a price could differ, and why.', blurb: 'Four dials, estimated pricing charges in dollars, and whether you can get the loan, kept apart from what it costs.', limits: 'Shows charges from a published Fannie Mae grid. It quotes no rate and is not an offer. A lender prices your full file and the actual home.', agent: 'Use it to explain to a buyer why a condo, a lower score or a smaller down payment changes the price.'},
    {id: 'optimizer', file: 'optimizer.html', group: 'plan', name: 'Strategy optimizer', h: 'What are your three best ways to buy?', lead: 'Enter your cash, income, debts and credit. See the plan with the lowest payment, the plan that takes the least cash, and the highest price that fits.', blurb: 'Your cash, income, debts and credit in. Three plans out: lowest payment, least cash, highest price.', limits: 'Plans use sample pricing and the common loan rules. They are not offers, and a lender may approve more, less or different terms.', agent: 'Start a first meeting here: three plans from four numbers, before you talk about homes.'},
    {id: 'income', file: 'income.html', group: 'loan', name: 'Income calculator', h: 'What income will a lender count?', lead: 'Pay, overtime, tips, rental income and self-employment, counted the way lenders do. Add your numbers and see the monthly figure and the papers behind it.', blurb: 'Pay, tips, rental income and self-employment, counted the way a lender does, with Fannie Mae’s method.', limits: 'Follows Fannie Mae’s published method but is not its tool. An underwriter decides what counts.'},
    {id: 'cash', file: 'cash.html', group: 'plan', name: 'Cash optimizer', h: 'Where does your cash do the most?', lead: 'Split a fixed amount between a bigger down payment, a lower rate and paying off debt, and see which mix stays within common debt limits and costs least.', blurb: 'A bigger down payment, a lower rate, or paying off debt: find the mix that stays within common debt limits and costs least.', limits: 'The lowest-cost mix on sample pricing. Debt-to-income limits vary by loan, lender and file.', agent: 'Show a buyer who is just over the limit what would bring them under it.'},
    {id: 'neighborhood', file: 'neighborhood.html', group: 'home', name: 'Neighborhood fit', h: 'Which neighborhood fits you?', lead: 'Say what matters to you, rate each area yourself, and see how much more a better fit could be worth to you.', blurb: 'Your priorities, your ratings, and a price premium that is personal to you.', limits: 'Your own ratings and value, not a market price. An appraiser will not count it. No data about who lives in an area.', agent: 'Let clients score areas themselves. The ratings are theirs, not yours. Follow fair housing law.'},
    {id: 'compare', file: 'compare.html', group: 'home', name: 'Compare homes', h: 'Which home really costs less?', lead: 'Put up to three homes side by side on full monthly cost, big bills ahead and what is left to check.', blurb: 'Up to three homes on full monthly cost: dues, Mello-Roos, insurance, solar, upkeep and repairs.', limits: 'Uses what you enter and sample figures. Not an inspection, appraisal or insurance quote.', agent: 'Fill it in with a client after a day of tours, then copy the notes to them.'},
    {id: 'programs', file: 'programs.html', group: 'loan', name: 'Special programs', h: 'Which programs could help you?', lead: 'Answer five questions to see loans, grants and tax credits worth asking about, such as HomeReady.', blurb: 'HomeReady, Home Possible, CalHFA and more, matched to your answers.', limits: 'A possible match, not eligibility. Funding can run out and rules change.', agent: 'Check it early. Some programs need a class or a lender that takes part.'},
    {id: 'county-costs', file: 'county.html', group: 'loan', name: 'County costs and limits', h: 'What does your county cost?', lead: 'Property tax, loan limits, transfer tax and who usually pays at closing, for all 58 California counties.', blurb: 'Property tax, 2027 loan limits and transfer tax for your county.', limits: 'Averages and published limits. Parcel taxes and special districts are extra.', agent: 'Limits, transfer tax and closing customs for any county in one place.'},
    {id: 'fha-va', file: 'fhava.html', group: 'loan', name: 'FHA and VA loans', h: 'Would an FHA or VA loan fit?', lead: 'See the payment, the upfront fee and the rules that apply to you, next to a conventional loan.', blurb: 'Payment, fees, residual income and offer rules, next to a conventional loan.', limits: 'Not from HUD, FHA or the VA. The VA decides your eligibility.', agent: 'Read the offer rules before you write or review one with these loans.'},
    {id: 'multi-unit', file: 'multiunit.html', group: 'home', name: 'Two to four units', h: 'Could you live in one unit and rent the rest?', lead: 'Price a duplex, triplex or fourplex you would live in: what it costs you each month after rent, the cash it takes, and how each loan treats it.', blurb: 'Buy two to four units, live in one: your cost after rent, cash needed, loan rules and the years ahead.', limits: 'Rent, vacancy and growth are assumptions. Loan limits and rules are the common ones and change. Not legal or tax advice.', agent: 'Show a buyer what the rent does to the payment and to qualifying before you tour buildings.'},
    {id: 'ready-score', file: 'ready.html', group: 'close', name: 'Closing readiness', h: 'How ready are you to close?', lead: 'A score that only you see. It picks up what you have done in the other tools and tells you the next three things to do.', blurb: 'A score only you see, with the next three things to do.', limits: 'A personal checklist. Not a credit score, a credit decision or a promise that a loan will close.'},
    {id: 'offer', file: 'offer.html', group: 'close', name: 'Offer and appraisal', h: 'What if the appraisal comes in low?', lead: 'Compare your offer with nearby sales, plan for a gap, and see how mortgage insurance or a seller credit could keep the deal together.', blurb: 'Offer price against likely value, ways to cover a gap, seller credits and your agent’s fee.', limits: 'Not an appraisal or an opinion of value. Only a licensed appraiser can set the value a lender uses.', agent: 'Enter up to four sales, adjust them, and rehearse the low-appraisal talk before the offer.'},
    {id: 'share', file: 'share.html', group: 'close', name: 'Share with my agent', h: 'What should your agent know?', lead: 'Choose the points that make your offer stronger. Private details stay out unless you add them.', blurb: 'Points your agent can use in the offer, without private details.', limits: 'You choose what goes in it and who sees it. Once shared, others may pass it on. Only share what is true.', agent: 'Ask buyers for this before you write the offer. It is built to drop into a cover note.'},
    {id: 'deal', file: 'deal.html', group: 'close', name: 'Deal workflow', h: 'Your deal, day by day', lead: 'Enter your acceptance date to see every deadline, who owns each task, and what to do before you remove a protection.', blurb: 'Every deadline and task from accepted offer to keys, with owners.', limits: 'Common California defaults. Your signed contract and your agent control the real dates.', agent: 'Set the acceptance date and hand your client the plan the same day.'},
    {id: 'contract', file: 'contract.html', group: 'close', name: 'Contract reader', h: 'What does your contract say?', lead: 'Paste the text to find dates, money and missing protections. It is read on your own device.', blurb: 'Finds dates, money and missing protections in text you paste. Read on your own device.', limits: 'Finds words, not meaning, and can miss things. Not legal advice. Ask your agent or an attorney.', agent: 'A second look at dates and blanks. It does not replace your broker’s review.'},
    {id: 'investor', group: 'invest', name: 'Rental property calculator', blurb: 'Cash flow and cash-on-cash return for 1 to 4 units, then debt coverage and after-tax return.', limits: 'Rent, vacancy and growth are assumptions. Not investment or tax advice.'},
    {id: 'deal-savers', file: 'dealsavers.html', group: 'agent', name: 'Deal Savers', h: 'What went wrong, and how do you save it?', lead: 'Pick the problem. Get the first steps, the ways to fix it, who has to agree, and the words to use with the other side.', blurb: 'Twelve common problems, from a low appraisal to a late closing, with fixes, scripts and a rescue plan.', limits: 'Common approaches, not a promise that a deal can be saved. The contract controls the dates, and the lender decides what a loan allows.', agent: 'Open it the moment a deal wobbles. For a low appraisal, it compares mortgage insurance, cash and a lower price in dollars.'},
    {id: 'listing', file: 'listing.html', group: 'agent', name: 'Listing buydown builder', h: 'Price cut or buydown?', lead: 'Compare the two for your listing, then use the seller presentation it fills in for you.', blurb: 'Compare a price cut with a rate buydown and get a seller presentation with your listing’s figures.', limits: 'Sample pricing, not loan terms to advertise. Credit limits depend on the buyer’s loan.', agent: 'The main event. Start here for any listing over 21 days old, or before a price cut.'},
  ];
  const GROUPS = [['start', 'Start here', 'What you know, what you can afford, whether to buy, and what payment fits your life.'], ['loan', 'Your loan and its price', 'What a lender counts, which loans fit, and why no two buyers get the same price.'], ['plan', 'Shape your plan', 'Trade cash, payment and time against each other.'], ['home', 'Choose a home', 'Compare homes and places on what they cost and what they are worth to you.'], ['close', 'Offer and close', 'From writing an offer to getting the keys.'], ['invest', 'Invest', 'For long-term rentals of 1 to 4 units.'], ['agent', 'For agents', 'Open to everyone, and it works with any lender.']];
  $('toolViews').outerHTML = TOOLS.filter(t => t.file).map(t => `<section data-view="${t.id}" hidden>
    <div class="page-head"><div class="wrap"><div class="crumbs"><a href="#home">Home</a> / ${t.group === 'agent' ? '<a href="#for-agents">For agents</a>' : '<a href="#calculators">Tools</a>'} / ${t.name}</div><h1>${t.h}</h1><p class="lead">${t.lead}</p></div></div>
    <div class="wrap" style="padding-block:24px 64px"><iframe class="calc-frame" id="f-${t.id}" title="${t.name}" data-src="${t.file}"></iframe></div></section>`).join('');
  const card = (t, no, p, more) => `<a class="card sec" href="#${t.id}"><div class="body">${no ? `<span class="no">${no}</span>` : ''}<h3>${t.name}</h3><p>${p}</p>${more ? `<span class="count">${more}</span>` : ''}</div></a>`;
  const TILE = {start: ['front-porch', 'two'], loan: ['manufactured-homes', ''], invest: ['desert-palms', 'two']};
  const LV = 'Simple, Explore, Analyze';
  $('hub').innerHTML = GROUPS.map(([g, title, sub], i) => `<div class="band${i % 2 ? ' alt' : ''}" style="padding-block:40px"><div class="wrap"><div class="band-head" style="margin-bottom:16px"><div><h2>${title}</h2><p class="muted">${sub}</p></div>${g === 'start' ? '<a class="btn outline" href="#strategies">Pick a goal first</a>' : ''}</div><div class="tools">${TOOLS.filter(t => t.group === g).map(t => card(t, '', t.blurb, '')).join('')}${g === 'agent' ? card({id: 'for-agents', name: 'For real estate agents'}, '', 'The buydown strategy explained, and how to use each tool with a client.', '') : g === 'close' ? card({id: 'services', name: 'Services marketplace'}, 'Coming soon', 'Inspectors, insurance, movers and more, with clear rules on who pays whom.', 'Placeholder') : ''}${TILE[g] ? `<img class="tile ${TILE[g][1]}" src="img/${TILE[g][0]}.jpg" alt="${PIC[TILE[g][0]]}" loading="lazy">` : ''}</div></div></div>`).join('');
  $('agentTools').innerHTML = [...TOOLS].sort((a, b) => (b.group === 'agent') - (a.group === 'agent')).filter(t => t.agent).map(t => card(t, t.id === 'listing' ? 'Start here' : GROUPS.find(g => g[0] === t.group)[1], t.agent, 'Open the tool')).join('');
  $('termsTools').innerHTML = '<thead><tr><th>Tool</th><th>What to keep in mind</th></tr></thead><tbody>' + TOOLS.map(t => `<tr><td><a href="#${t.id}">${t.name}</a></td><td>${t.limits}</td></tr>`).join('') + '</tbody>';
  const SERVICES = [['Title insurance', 'Protects against problems with past ownership.', 0], ['Escrow', 'Holds money and papers until everyone has done their part.', 0], ['Home inspection', 'General, roof, sewer, pest and foundation.', 0], ['Home insurance', 'Required by your lender. Start in the first three days.', 0], ['Home warranty', 'Covers some repairs in the first year.', 0], ['Real estate attorney', 'For contract, title or tax questions about a deal.', 0],
    ['Movers', 'Local and long distance.', 1], ['Internet and utilities', 'Set up service for the day you move in.', 1], ['Cleaning and junk removal', 'Before you arrive, and after you leave.', 1], ['Contractors and repairs', 'Licensed trades for work after closing.', 1], ['Furniture and appliances', 'After closing, so new credit does not affect your loan.', 1], ['Security and smart home', 'Locks, cameras and alarms.', 1]];
  const svc = s => `<div class="card"><h3>${s[0]}</h3><p class="muted" style="margin:8px 0 12px;font-size:14px">${s[1]}</p><span class="badge" style="margin:0">${s[2] ? 'Affiliate fee possible' : 'No referral fee'}</span></div>`;
  $('svcClose').innerHTML = SERVICES.filter(s => !s[2]).map(svc).join(''); $('svcHome').innerHTML = SERVICES.filter(s => s[2]).map(svc).join('');
  const safeUrl = u => /^https:\/\//.test(u || '') ? esc(u) : '';
  const DEFAULTS = (() => { const R = window.REGION, {creditBands, ...pricing} = window.PRICING, by = (a, k, f) => Object.fromEntries(a.map(x => [x[k], f(x)]));
    const state = Object.fromEntries(['propertyTaxPct', 'insurancePer300k', 'closingCostPct', 'sellingCostPct', 'maintenancePct', 'utilitiesMonthly', 'stateIncomeTaxPct', 'medianPrice', 'medianRent', 'dwellingSharePct', 'loanLimitYear', 'conformingBaseline', 'fhaFloor'].map(k => [k, R[k]]));
    return {pricing, state, assume: {...window.GROWTH, ...window.ASSUME}, email: CONTACT, loans: {...R.loansOffered}, feeds: by(R.listingFeeds, 'id', f => f.live), feedNames: by(R.listingFeeds, 'id', f => f.name), bands: by(creditBands, 'id', b => ({add: b.add, fhaAdd: b.fhaAdd})), bandNames: by(creditBands, 'id', b => b.label), counties: by(R.counties, 'id', c => ({limit: c.limit, fha: c.fha, tax: c.tax, price: c.price})), countyNames: by(R.counties, 'id', c => c.name),
      cities: by(R.cities, 'name', c => c.tiers.map(([u, rate]) => ({upTo: u === Infinity ? null : u, rate})))}; })();
  let settings = null;
  const company = p => { const fee = p.paid === 'affiliate', url = safeUrl(p.url), dis = safeUrl(p.disclosure), ext = 'target="_blank" rel="noopener"';
    return `<div class="card"><h3>${esc(p.name)}</h3><p style="margin:8px 0"><span class="badge" style="margin:0">${fee ? 'We may earn a fee' : 'No fee to us'}</span></p><p class="muted" style="font-size:14px">${esc(p.category)}. ${esc(p.about)}</p><p class="caption">${p.license ? `License ${esc(p.license)}, checked ` : 'Checked '}${nice(p.checked)}. Not an endorsement.</p>
      ${p.related ? `<p style="font-size:14px"><strong>This company is related to Porchlight.</strong> <a href="${dis}" ${ext}>Read the disclosure first</a>. You are not required to use it.</p>` : ''}${url ? `<a href="${url}" ${ext}>Visit website</a>` : ''}</div>`; };
  const nice = d => new Date(d + 'T12:00').toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'});
  const classLine = () => { const k = settings?.klass, now = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10); return k?.date && k.date >= now ? [nice(k.date), k.time, k.place].filter(Boolean).join(', ') : ''; };
  function useSettings(s) {
    settings = s; window.applySettings(s); window.showSoon(); drawPlace(); showChecked();
    if (s.contact?.email) { CONTACT = s.contact.email; document.querySelectorAll('[data-contact]').forEach(a => { a.textContent = CONTACT; a.href = 'mailto:' + CONTACT; }); }
    const when = classLine(); $('classWhen').textContent = when ? `Next class: ${when}. Leave your name and email to save a seat.` : 'Next date to be announced. Leave your name and email and we will send the date.';
    const isClose = c => c === 'Other closing service' || SERVICES.some(x => !x[2] && x[0] === c), shown = (s.partners || []).filter(p => p.show && p.checked && !(isClose(p.category) && p.paid !== 'none') && (!p.related || safeUrl(p.disclosure))).sort((a, b) => a.name.localeCompare(b.name));
    [['svcCloseList', true], ['svcHomeList', false]].forEach(([id, close]) => { const l = shown.filter(p => isClose(p.category) === close); $(id).innerHTML = l.length ? `<h3 style="margin:32px 0 16px">Companies, in alphabetical order</h3><div class="grid">${l.map(company).join('')}</div>` : ''; });
    $('svcLead').textContent = shown.length ? 'People who can help with your move, and how anyone here is paid. Compare at least two or three before you choose.' : 'Coming soon: one place to find the people a move takes. No companies are listed yet. This page shows how it will work, and how anyone would be paid.';
  }
  const loaded = Promise.resolve();
  let opened = false; const settled = Promise.race([loaded, new Promise(r => setTimeout(r, 1500))]).then(() => { opened = true; });
  const openFrame = f => { if (f.src) return; if (!settings) { f.src = f.dataset.src; return; }
    const up = f.parentNode, next = f.nextSibling; f.remove(); f.name = JSON.stringify({plSettings: settings}); f.src = f.dataset.src; up.insertBefore(f, next); };
  const closeFrames = () => frames.forEach(f => { if (f.src) { f.src = 'about:blank'; f.removeAttribute('src'); } });

  const views = [...document.querySelectorAll('[data-view]')];
  $('fDisclaimer').innerHTML = G.disclaimer;
  $('fLegal').textContent = FOOTER; $('oneLegal').textContent = BY + FOOTER;
  $('srcBody').innerHTML = G.sources;

  const STAGES = [['Get ready', 'Your money, your income and your approval.', ['ready', 'mortgage', 'pay-income', 'self-employed-income', 'certainty']],
    ['Buy', 'From the first tour to the keys.', ['process', 'agents', 'pitfalls']],
    ['Think long term', 'Timing, wealth and the risks of owning.', ['timing', 'wealth', 'risks']],
    ['Look it up', 'Myths, tools and where to turn.', ['myths', 'tools']]];
  const CHECKS = [
    ['get-ready', 0, 'Get ready', 'What to have in order before you make an offer.', [
      ['Your money', ['Write a real budget from your bank and card statements', 'Set the monthly housing cost you are comfortable with', 'Save for the down payment and closing costs', 'Plan to keep an emergency fund after closing', 'Look into down payment assistance, and ask what has to be repaid']],
      ['Your credit and debts', ['Pull your free reports at AnnualCreditReport.com and dispute any errors', 'Pay every bill on time', 'Pay down card balances', 'Avoid new credit and large purchases']],
      ['Your papers', ['Pay stubs covering the last 30 days, for every borrower', 'W-2s and federal tax returns for the last two years', 'Two to four months of statements for every account, all pages', 'Leases, award letters or court orders for any other income', 'A short note on any gap, leave or change in how you are paid', 'What you owe now on student loans, car loans and cards', 'Where you have lived for the last few years, with landlord contacts', 'Photo identification', 'A signed gift letter and proof of the transfer, if family is helping']],
      ['If you work for yourself', ['Keep business and personal accounts apart', 'Talk with a tax advisor and a loan advisor before you file', 'Two years of business returns with every K-1, if you own 25 percent or more', 'A current profit and loss statement', 'Two or three months of business bank statements, and your business license']],
      ['Before you make offers', ['Have your income, savings and credit verified (at Porchlight, Full Pre-Approval)', 'Compare lenders using Loan Estimates', 'Choose an agent, and understand the written buyer agreement', 'Set your top price from your budget, not from your approval']],
    ]],
    ['buy', 1, 'Buy', 'From choosing a home to signing the papers.', [
      ['Choosing a home', ['List what you need and want, then rank it', 'Compare homes on total monthly cost, condition and location', 'Get an insurance quote for the address', 'Ask for the association’s dues, rules and documents, if there is one', 'For a condo, ask your lender early whether the project can be financed']],
      ['Making the offer', ['Learn the recent sales of similar homes nearby', 'Decide your top price before you write the offer', 'Ask for any seller credit in the offer, not later', 'Know each contingency and its deadline before you sign']],
      ['During escrow', ['Before you wire money, call escrow at a number you already know', 'Deposit your earnest money', 'Schedule the inspections, and go to them', 'Review the seller’s disclosures and the preliminary title report', 'Complete your loan file and the appraisal', 'Choose how to hold title', 'Buy homeowners insurance', 'Remove each contingency by its deadline, once you are satisfied']],
      ['The last 30 days', ['No new credit, no new job and no large purchases', 'Pay every bill on time', 'No deposits you cannot explain', 'Keep the money for closing in one account', 'Send papers within a day of each request, and only what was asked', 'Compare your Closing Disclosure with your Loan Estimate. You must receive it at least three business days before you sign', 'Do the final walkthrough', 'Sign, and send your remaining funds']],
    ]],
    ['long-term', 2, 'Think long term', 'From the first weeks in the home to passing it on.', [
      ['The first weeks', ['Put every closing document and your insurance policy in a safe place', 'Watch the mail for your recorded deed and title insurance policy', 'Find the main water shutoff, the electrical panel and the gas or heating shutoff', 'File for the homeowners’ exemption, if this is your main home', 'Plan for a supplemental tax bill, which may not be paid from your impound account']],
      ['All year', ['Put money aside for repairs every month', 'Keep your emergency fund full', 'Check for leaks, clean gutters and drains, and change filters', 'Test smoke detectors and GFCI outlets', 'Keep records of repairs and improvements']],
      ['Spring and fall', ['Look over the roof, gutters, chimney, caulking and weatherstripping', 'Trim trees and shrubs away from the house']],
      ['Once a year', ['Check the attic for leaks', 'Service the heating', 'Make sure the ground slopes away from the foundation']],
      ['If you plan to keep the home for life', ['Choose a payment you can carry in retirement', 'Think about extra principal, so the loan ends sooner', 'Ask an estate planning attorney how to hold title', 'Get advice before you give the home away or change the title']],
      ['If a payment gets hard', ['Call your servicer before you miss one', 'Ask for every option in writing', 'Call a housing counselor approved by HUD, free: 1-800-569-4287', 'Do not pay anyone up front who promises to save your home']],
    ]],
  ];
  const checkOf = slug => CHECKS.find(c => STAGES[c[1]][2].includes(slug));
  $('checkViews').outerHTML = CHECKS.map(([id, i, name, lead, groups]) => `<section data-view="checklist-${id}" hidden><div class="wrap onepage">
    <div class="btns noprint"><button type="button" class="btn primary" data-print>Print or save as a PDF</button><a class="btn outline" href="#${STAGES[i][2][0]}">Back to the guide</a></div>
    <div class="sheet checks"><p class="eyebrow">Homebuying checklist, stage ${i + 1} of 3</p><h1>${name}</h1><p class="lead">${lead}</p>
      <div class="ckcols">${groups.map(([t, list]) => `<section><h2>${t}</h2><ul>${list.map(x => `<li><label><input type="checkbox"><span>${x}</span></label></li>`).join('')}</ul></section>`).join('')}</div>
      <p class="caption legal">Checks stay on this page and are not saved. General education only, not financial, tax or legal advice, not a loan application, and not an approval or a commitment to lend. Your lender or contract may ask for something different. ${BY}${FOOTER}</p></div></div></section>`).join('');
  document.addEventListener('click', e => { if (e.target.closest('[data-print]')) window.print(); });
  views.push(...document.querySelectorAll('[data-view^="checklist-"]'));
  $('secGrid').innerHTML = STAGES.map(([t, sub, slugs], i) => `<div class="card stage"><span class="no">Stage ${i + 1}</span><h3>${t}</h3><p>${sub}</p><ul>${slugs.map(k => bySlug[k]).map(s =>
    `<li><a href="#${s.slug}"${s.slug === 'mortgage' ? ' class="core"' : ''}><b>${s.n}. ${esc(s.title)}</b><span>${s.questions.length} questions${s.slug === 'mortgage' ? ' · the core of the guide' : ''}</span></a></li>`).join('')}</ul>${CHECKS[i] ? `<p class="caption" style="margin:12px 0 0"><a href="#checklist-${CHECKS[i][0]}">Print the ${t} checklist</a></p>` : ''}</div>`).join('');

  const shareQ = (slug, q) => PLShare.one(slug, 'q-' + q.id, 'answer', q.q, 'A plain-English answer from Keylight, a free homebuying guide.');
  const mythCard = (q, k, lead) => `<article class="card myth${lead === true ? ' lead' : ''}"${typeof k === 'number' ? ` id="q-${q.id}"` : ''}><span class="tag">${lead === true ? 'The myth that costs the most' : 'Myth'}</span><h2 class="t3">${esc(q.q.replace(/^Myth:\s*/, ''))}</h2><span class="real">What is true</span><div class="ans">${q.html}</div>${typeof k === 'number' ? shareQ('myths', q) : ''}</article>`;
  const myths = bySlug.myths.questions;
  $('mythPreview').innerHTML = [0, 1, 2].map(i => myths[i]).filter(Boolean).map(q => mythCard(q)).join('');
  const NEXT = `<section class="note nextstep"><h2>Your next step</h2><p>Add your numbers at <a href="https://www.porchlightup.com">porchlightup.com</a> to see an estimate on real homes. When you are ready to shop, complete Full Pre-Approval there, so the price rests on checked numbers.</p><p><strong>Have these ready</strong></p><ul><li>Your approximate credit score</li><li>Your income before taxes</li><li>Your monthly debts</li><li>The cash you have available</li><li>For Full Pre-Approval, your income and bank documents</li></ul><p>You and your agent can use Porchlight even if you choose another lender.</p><p style="margin:0"><a class="btn primary" href="https://www.porchlightup.com">Go to porchlightup.com</a></p></section>`;
  let tocObs = null;
  function renderGuide(slug) {
    const s = bySlug[slug], i = G.sections.indexOf(s);
    $('gTitle').textContent = s.title;
    $('gPhoto').src = `img/${PHOTO[slug]}.jpg`; $('gPhoto').alt = PIC[PHOTO[slug]];
    $('gLead').innerHTML = `<p>${esc(s.blurb)}</p>${PLFigures.line(slug)}`; $('gShare').innerHTML = PLShare.row(slug);
    $('gBrief').innerHTML = `<section class="brief" aria-labelledby="briefH"><h2 id="briefH">The short version</h2><dl>${s.brief.map(([k, x]) => `<div><dt>${k}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl>${s.lead ? `<div class="caption">${s.lead}</div>` : ''}${checkOf(slug) ? `<p class="caption"><a href="#checklist-${checkOf(slug)[0]}">Print the ${checkOf(slug)[2]} checklist</a>, one page</p>` : ''}</section>`;
    $('gNav').innerHTML = STAGES.map(([t, , slugs]) => `<span class="stgrp"><span class="stg">${t}</span>` + slugs.map(k => bySlug[k]).map(x => `<a href="#${x.slug}"${x === s ? ' aria-current="page"' : ''}>${x.n}. ${esc(x.short)}</a>`).join('') + '</span>').join('');
    $('gPick').textContent = `Part ${s.n} of ${G.sections.length}: see all parts`; $('gPick').setAttribute('aria-expanded', 'false');
    const isMyths = slug === 'myths';
    $('gToc').hidden = isMyths;
    document.querySelector('.doc').style.gridTemplateColumns = isMyths ? 'minmax(0,1fr)' : '';
    $('gBody').style.maxWidth = isMyths ? 'none' : '';
    const prev = G.sections[i - 1], next = G.sections[i + 1];
    const pager = `<nav class="pager" aria-label="Previous and next section">
      ${prev ? `<a class="card" href="#${prev.slug}"><small>Previous</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}
      ${next ? `<a class="card next" href="#${next.slug}"><small>Next</small><b>${esc(next.title)}</b></a>` : `<a class="card next" href="#get-started"><small>Next</small><b>Get started</b></a>`}</nav>`;
    const cta = slug === 'ready' ? `<div class="note" style="margin:8px 0 32px"><p><strong>Weighing renting against buying?</strong> The <a href="#rent-or-buy">rent or buy calculator</a> counts every cost of owning, the tax rules at sale, and what heirs inherit.</p></div>`
      : slug === 'mortgage'
      ? `<div class="note" style="margin:8px 0 32px"><p><strong>Want to see your own numbers?</strong> Try the <a href="#calculator">affordability calculator</a>, or <a href="#get-started">request a private follow-up</a> with a licensed loan advisor.</p></div>` : '';
    if (isMyths) {
      $('gBody').innerHTML = `<div class="note" style="margin:0 0 24px"><p><strong>Think you know these already?</strong> The <a href="#quiz">homebuyer quiz</a> puts ideas like these into real situations and builds you a reading list from what you miss.</p></div><div class="myths">${s.questions.map((q, k) => mythCard(q, k, k === 0)).join('')}</div><div style="margin-top:32px">${pager}</div>`;
    } else {
      $('gToc').innerHTML = `<p>In this section</p><ol>${s.questions.map(q => `<li><button type="button" data-q="${q.id}">${esc(q.q)}</button></li>`).join('')}</ol>`;
      $('gBody').innerHTML = (slug === 'ready' ? '<div class="note" style="margin:0 0 32px"><p><strong>Not sure where to start?</strong> Take the <a href="#quiz">homebuyer quiz</a>. It takes a few minutes, asks nothing about you, and points you to the parts of this guide worth reading first.</p></div>' : '') + s.questions.map((q, k) => `<article id="q-${q.id}"><h2>${esc(q.q)}</h2>${q.html}${shareQ(slug, q)}</article>${k === 1 ? cta : ''}`).join('') + (slug === 'certainty' ? NEXT : '') + pager;
      if (tocObs) tocObs.disconnect();
      const btns = [...$('gToc').querySelectorAll('button')];
      tocObs = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) btns.forEach(b => b.classList.toggle('on', 'q-' + b.dataset.q === e.target.id));
      }), {rootMargin: '-100px 0px -60% 0px'});
      $('gBody').querySelectorAll('article').forEach(a => tocObs.observe(a));
    }
    window.showSoon();
    $('gBody').querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  }
  $('gPick').addEventListener('click', e => e.currentTarget.setAttribute('aria-expanded', e.currentTarget.getAttribute('aria-expanded') !== 'true'));
  $('gToc').addEventListener('click', e => {
    const b = e.target.closest('button[data-q]'); if (!b) return;
    const t = $('q-' + b.dataset.q); if (t) t.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  });
  let gqTo = null;
  const showGq = () => { const t = gqTo && $('q-' + gqTo); gqTo = null; if (!t) return; t.tabIndex = -1;
    t.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); t.focus({preventScroll: true}); };
  document.addEventListener('click', e => { const a = e.target.closest('a[data-gq]'); if (!a) return;
    gqTo = a.dataset.gq; if (NAV.same(a)) { e.preventDefault(); showGq(); } });
  const GOALS = [
    {id: 'payment', name: 'The lowest monthly payment', short: 'Lowest monthly payment', sub: 'For buyers whose limit is the payment, not the cash.', list: [
      ['points', 'Pay points for a lower rate', 'A point is an upfront fee, usually 1% of the loan, that lowers your rate for as long as you keep the loan.', 'You have cash to spare and expect to keep the loan past the break-even point.', 'If you sell or refinance before then, the points cost more than they saved.', [['calculator', 'Compare points at Analyze'], ['mortgage:how-is-a-mortgage-rate-priced', 'Why buyers pay different prices']]],
      ['credit', 'Ask the seller for a credit, not a price cut', 'A seller credit, also called a concession, can pay for points. The same dollars can lower the payment more as points than as a lower price.', 'The home has been for sale a while, or the seller is already willing to give something.', 'The limit depends on your loan and down payment, from 3% to 9% of the price on a conventional loan. A credit cannot be more than your actual costs, and it does not raise an appraisal.', [['offer', 'Price cut or credit?'], ['agents', 'Read the guide']]],
      ['buydown', 'Use a temporary buydown', 'A temporary buydown lowers your rate for the first one to three years, then it steps up to the full rate. It is paid for at closing, often by the seller or a builder.', 'You expect your income to rise, and someone else is paying for it.', 'You must qualify at the full rate, and the payment rises each year until it gets there. A seller-paid buydown counts toward the seller credit limit.', [['offer', 'Check the credit limit']]],
      ['down', 'Put more down', 'Each extra dollar down lowers the loan. Below 20% down on a conventional loan, it lowers the mortgage insurance too.', 'You would still have savings left after closing.', 'Cash in a house is hard to get back out. Do not empty your emergency fund.', [['cash', 'Open the cash optimizer']]],
      ['score', 'Raise your credit before you apply', 'Conventional rates and mortgage insurance are priced by credit range. Moving up one range can lower both.', 'You are a few months from buying and close to the next range.', 'Once your loan is in process, do not open, close or run up accounts.', [['calculator', 'See what a better range does'], ['mortgage:what-are-loan-level-price-adjustments-llpas', 'How credit changes the price']]],
      ['types', 'Compare loan types', 'FHA and VA loans are priced differently from conventional loans. With a small down payment or a lower credit score, one of them may cost less each month.', 'You have under 10% down, or you are eligible for a VA loan.', 'Both carry an upfront fee, and FHA mortgage insurance lasts for the life of most loans.', [['fha-va', 'Compare FHA, VA and conventional']]],
      ['assume', 'Take over the seller’s loan', 'FHA and VA loans can be assumed by a buyer the loan servicer approves. You keep the seller’s rate and the years left on the loan.', 'The seller’s rate is well below today’s, and you can cover the gap between the price and the loan balance.', 'That gap is paid in cash or with a second loan. Approval can be slow, and a seller with a VA loan may have their VA benefit tied up until the loan is repaid.', [['fha-va', 'About FHA and VA loans']]],
    ]},
    {id: 'cash', name: 'The least cash at closing', short: 'Least cash at closing', sub: 'For buyers who can carry the payment but are short on savings.', list: [
      ['lowdown', 'Choose a low down payment loan', 'Conventional loans start at 3% down for many first-time buyers, FHA loans at 3.5%, and VA loans at zero for those who qualify.', 'Your income supports the payment and saving 20% would take years.', 'A smaller down payment means a larger loan, mortgage insurance on most loans, and less room if prices dip.', [['fha-va', 'Compare the loans'], ['programs', 'Find programs']]],
      ['dpa', 'Use a down payment assistance program', 'State, county, city, employer and nonprofit programs can cover part of the down payment or closing costs. Help comes as a grant, a loan that is forgiven over time, a second loan with no payment until you sell, or a share of your future gain.', 'You meet the program’s income limit. Many reach well above low income, and some are open to repeat buyers.', 'Most help is a loan you repay when you sell or refinance. The rate on the first loan can be higher, money runs out during the year, and each program has its own list of lenders. We have not confirmed which ones Porchlight can work with, so ask first.', [['programs', 'See which programs could fit'], ['mortgage', 'Read the guide']]],
      ['costs', 'Ask the seller to cover closing costs', 'A seller credit can pay closing costs and prepaid taxes and insurance. It cannot be used for the down payment.', 'The seller wants a clean sale more than the last dollar of price.', 'Ask for it in the offer. Adding a credit later means a contract change and a new look from the lender.', [['offer', 'Check the credit limit']]],
      ['lcredit', 'Take a lender credit', 'You accept a slightly higher rate, and the lender gives you a credit toward closing costs.', 'You expect to sell or refinance within a few years.', 'You pay for the credit in every payment for as long as you keep the loan.', [['calculator', 'Compare credits at Analyze']]],
      ['fee', 'Ask the seller to pay your agent’s fee', 'Your agent’s fee is set in your agreement with your agent and is always negotiable. Your offer can ask the seller to pay it, which saves you cash at closing.', 'Cash is your tightest limit.', 'If the seller covers it through a higher price, you borrow it. Paying it in cash costs less in total.', [['offer', 'Through the price, or in cash?']]],
      ['gift', 'Use a family gift the right way', 'Most loans let family give money toward the down payment and closing costs.', 'A relative is able to help and you tell your lender up front.', 'Sign the gift letter before the money moves, and send it from one bank account to another, never cash. If it has to be repaid it is a loan: the money may not count, and the payment raises your debt-to-income ratio.', [['pitfalls', 'Read the gift rules']]],
      ['retire', 'Use retirement savings with care', 'Up to $10,000 can come out of an IRA for a first home without the 10% early withdrawal penalty, and many 401(k) plans allow a loan.', 'The amount is small next to your balance and it clears a real hurdle.', 'Income tax can still apply to an IRA withdrawal, a 401(k) loan is repaid from your pay, and the money stops growing for retirement. Talk with a tax professional first.', [['mortgage', 'Where down payments come from']]],
    ]},
    {id: 'power', name: 'More buying power', short: 'More buying power', sub: 'For buyers whose income alone does not reach the home they need.', list: [
      ['cobuy', 'Buy with friends or family', 'Two or more people apply together. The lender counts everyone’s income, debts and credit, and everyone owns a share of the home.', 'You trust each other with money, plan to stay about the same number of years, and will put the agreement in writing.', 'Each borrower owes the whole payment, not only a share. One lower credit score can raise the rate for all. Moving out does not take you off the loan.', [['@dive-cobuy', 'How co-buying works'], ['income', 'Count your incomes']]],
      ['cosign', 'Add a co-borrower who will not live there', 'A parent or relative can join the loan without living in the home. Their income, debts and credit are counted with yours.', 'Your income is growing but does not yet qualify alone.', 'They owe the whole loan too, and it can limit their own borrowing. On a conventional loan, expect to need at least 5% down.', [['income', 'Count your incomes']]],
      ['units', 'Buy two to four units and live in one', 'A home with two to four units is financed as a home when you live in one of them. Conventional loans start at 5% down and FHA loans at 3.5%, and a lender can count part of the other units’ rent as income.', 'You are willing to be a landlord and to live next door to your tenants.', 'Larger loans in high-cost counties need 15% to 25% down, FHA has a rent test for three and four units, and tenants have rights under state and local law.', [['multi-unit', 'Run the numbers'], ['@dive-units', 'How it works']]],
      ['adu', 'Buy a home with a rentable second unit', 'Rent from one legal accessory unit (ADU) can count as income: about 75% of the rent, up to 30% of the income you qualify on.', 'The home already has a permitted unit with its own kitchen and bath.', 'The unit must be legal. With less than a year as a landlord, the rent counted is held to your own housing payment.', [['@dive-adu', 'How ADUs work'], ['income', 'Count the rent']]],
      ['income', 'Count all of your income', 'Overtime, bonuses, tips, self-employment and some rental income can count, each with its own rule on how long you must have received it.', 'Your pay is more than a salary.', 'Income that is not on paper usually does not count, and write-offs lower self-employed income.', [['income', 'Open the income calculator']]],
      ['debt', 'Pay off a debt before you apply', 'A lender compares your monthly debts with your income. Paying off a car loan or a card can raise what you qualify for more than the same cash added to the down payment.', 'A debt has a high payment and a small balance left.', 'Keep enough cash to close. Ask your lender first, so the payoff can be documented.', [['cash', 'Open the cash optimizer']]],
      ['fixer', 'Buy a home that needs work', 'A renovation loan, such as HomeStyle or FHA 203(k), covers the purchase and the repairs in one loan, based on the home’s value after the work.', 'You found a home priced below its neighbors because of its condition.', 'It takes contractor bids up front, more paperwork and a longer closing, and repairs often cost more than planned.', [['programs', 'See renovation loans']]],
    ]},
    {id: 'cost', name: 'The lowest total cost', short: 'Lowest total cost', sub: 'For buyers who want to pay the least over the years.', list: [
      ['pmi', 'Use mortgage insurance, then drop it', 'Mortgage insurance on a conventional loan is not permanent. You can ask to cancel it once the loan reaches 80% of the home’s original value. Putting 19.5% down instead of 20% keeps some cash in hand for a small monthly cost.', 'Cash matters at closing, or the lender’s rate is lower with mortgage insurance than at 20% down. Ask for both quotes.', 'On cost alone, 20% down usually wins. FHA mortgage insurance does not follow the same rule.', [['calculator', 'Compare 20%, 19.5% and less']]],
      ['miform', 'Choose how to pay mortgage insurance', 'Mortgage insurance can be paid monthly, as one premium at closing, or by the lender in exchange for a higher rate.', 'A seller credit could pay a one-time premium, or the monthly cost is what keeps you from qualifying.', 'A one-time premium is usually not refunded if you sell early. Lender-paid insurance is part of the rate, so it cannot be cancelled.', [['mortgage', 'Read about mortgage insurance']]],
      ['waiver', 'Check for waived pricing charges', 'Conventional loans add pricing charges for lower credit scores, smaller down payments and condos. They are waived for first-time buyers with income at or below the area median (120% of it in high-cost areas), and on HomeReady loans.', 'You are a first-time buyer and your income is near the area median.', 'Lenders set their own rates on top of this, so compare offers. Income limits change every year.', [['programs', 'Check the programs'], ['mortgage:what-are-loan-level-price-adjustments-llpas', 'What the charges are']]],
      ['extra', 'Pay extra toward the loan', 'Extra principal lowers the balance right away. It ends mortgage insurance sooner and can take years off the loan.', 'Your rate is higher than your savings earn, and your emergency fund is in place.', 'Your required payment stays the same, and the money is hard to get back.', [['calculator', 'Try an extra payment at Explore']]],
      ['nopoints', 'Skip points you will not use', 'Points pay back slowly. If you are likely to move or refinance first, the loan with no points costs less in total.', 'You expect to stay less than the break-even time.', 'Nobody knows when rates will fall. Plan on the loan you sign.', [['calculator', 'Find your break-even at Analyze']]],
      ['split', 'Put each dollar where it does the most', 'The same cash can go to the down payment, to points, or to paying off a debt. Which costs least depends on how long you stay.', 'You have more cash than the minimum and want to know the best split.', 'The best split changes with the length of your stay, so run it for a short stay and a long one.', [['cash', 'Open the cash optimizer']]],
      ['shop', 'Compare loan offers', 'Lenders price the same loan differently. Ask two or more for a Loan Estimate for the same loan on the same day, then compare the rate, APR, points and fees.', 'Always. It costs you nothing but time.', 'Compare within a short window, so credit scoring treats the checks as one.', [['mortgage:why-should-i-shop-and-compare-mortgage-offers', 'How to compare offers'], ['mortgage:how-is-a-mortgage-rate-priced', 'Why buyers pay different prices']]],
      ['allcosts', 'Count every cost of owning', 'Property tax, insurance, upkeep, dues and utilities continue for as long as you own the home. Two homes at the same price can cost very different amounts to run.', 'You are choosing between homes, or between a condo with dues and a house.', 'Growth in prices and costs is an assumption. Nobody can predict it.', [['calculator', 'See the lifetime cost'], ['@dive-types', 'Compare home types']]],
    ]},
    {id: 'keep', name: 'Keep the home for life and pass it on', short: 'Keep it for life', sub: 'For buyers who plan to stay, and want the home to build wealth for their family.', list: [
      ['stepup', 'Plan around the step-up in basis', 'Heirs generally take a home at its value on the day the owner dies. The growth during the owner’s life is not taxed as a capital gain.', 'You expect to stay for good and want the home to go to your family.', 'A gift during your life passes on your original basis, not a stepped-up one. Tax law can change.', [['rent-or-buy', 'See the tax each path owes'], ['wealth', 'Read the guide']]],
      ['payoff', 'Own it free and clear before you retire', 'Extra principal each month can end a 30-year loan years early. A home with no loan is much easier to keep on retirement income.', 'You will stop working before a 30-year loan would end.', 'Property tax, insurance and upkeep continue after the loan is paid.', [['calculator', 'See the extra payment needed']]],
      ['title', 'Hold title with care', 'In California, a home held as community property can generally be stepped up in full when the first spouse dies. Joint tenancy may step up only half. A living trust generally keeps the step-up and can avoid probate.', 'You are married, or you want the home to pass without a court process.', 'How to hold title is a legal decision. Ask an estate planning attorney.', [['wealth', 'Read the guide']]],
      ['prop19', 'Know what happens to the property tax', 'California limits growth in your taxable value while you own the home. A child keeps that value only by making the home their main residence, filing within a year, and staying under a limit.', 'You want a child to live in the home after you.', 'If the child rents it out or sells, the home is reassessed at market value.', [['rent-or-buy', 'See Proposition 19 at Analyze']]],
      ['age', 'Buy a home you can grow old in', 'Stairs, bathrooms, and the distance to family and care matter more each decade.', 'You are choosing between homes and plan to stay.', 'Changes for later life can be costly. Check what the home would need.', [['neighborhood', 'Rate the neighborhoods'], ['@dive-types', 'Compare home types']]],
    ]},
    {id: 'offer', name: 'Win the home and keep the deal together', short: 'Win the home', sub: 'For buyers in a competitive market, or with little room for surprises.', list: [
      ['verified', 'Have your income checked before you offer', 'When a lender has already reviewed your income and asset papers, your agent can tell the seller so. It is not a commitment to lend, but it deals with the most common surprises early.', 'You are self-employed, paid by commission or tips, or have more than one income.', 'A new job, new debt or a large deposit after the review can change the answer.', [['income', 'Count your income'], ['ready-score', 'Check your readiness']]],
      ['comps', 'Price the offer against nearby sales', 'The appraiser will use recent sales of similar homes nearby. Know them before you choose a price.', 'Homes near you are selling above the asking price.', 'A lender lends on the lower of the price and the appraised value.', [['offer', 'Check the price']]],
      ['gap', 'Plan for a low appraisal', 'Decide ahead of time how much of a gap you could cover in cash, and what you would ask the seller to do.', 'You are offering above the recent sales.', 'Cash used for a gap cannot also be your down payment or your reserves.', [['offer', 'Plan for a gap']]],
      ['share', 'Give your agent the points that help', 'A seller weighs how likely you are to close, not only your price. Share what makes your offer strong and keep private details out.', 'Your approval and your cash are solid and the seller has other offers.', 'Never state anything in an offer that is not true.', [['share', 'Share with my agent']]],
      ['dates', 'Track every deadline', 'Each protection in a contract has a deadline. Know what you give up before you remove one.', 'Your offer has been accepted.', 'Deadlines come from your own contract, which may differ from the usual ones.', [['deal', 'Open the deal workflow']]],
    ]},
  ];
  const LV_ORDER = ['simple', 'explore', 'analyze'], LV_NAME = {simple: 'Simple', explore: 'Explore', analyze: 'Analyze'}, LV_TAG = {simple: 'Basics', explore: 'Intermediate', analyze: 'Advanced'};
  const LV_SAY = {simple: n => `The basics, ${n} strategies`, explore: n => `Plus intermediate, ${n} in all`, analyze: n => `Plus advanced, all ${n}`};
  const LV_KEYS = {explore: ['points', 'credit', 'buydown', 'lcredit', 'fee', 'cobuy', 'cosign', 'pmi', 'extra', 'nopoints', 'age', 'comps', 'gap', 'share'],
    analyze: ['assume', 'retire', 'units', 'adu', 'fixer', 'miform', 'waiver', 'split', 'title', 'prop19']};
  const lvOf = key => LV_KEYS.analyze.includes(key) ? 'analyze' : LV_KEYS.explore.includes(key) ? 'explore' : 'simple';
  const ASKED = [['s-pmi', 'Mortgage insurance'], ['s-credit', 'Seller credits'], ['s-dpa', 'Down payment help'], ['s-cobuy', 'Co-buying'], ['s-units', 'Two to four units'], ['dive-adu', 'ADUs'], ['dive-types', 'Condo, townhome or house']];
  const SOON = {types: 'fha va', lowdown: 'fha va', units: 'fha va', fixer: 'fha'};
  window.PLIndex = {TOOLS, GOALS}; // for the search box
  const goalTools = g => new Set(g.list.flatMap(s => s[5].map(([r]) => r)).filter(r => r[0] !== '@' && TOOLS.some(t => t.id === r))).size;
  const stratLink = ([r, t]) => r[0] === '@' ? `<a href="#strategies" data-jump="${r.slice(1)}">${t}</a>` : r.includes(':') ? `<a href="#${r.split(':')[0]}" data-gq="${r.split(':')[1]}">${t}</a>` : `<a href="#${r}">${t}</a>`;
  $('goalPick').innerHTML = GOALS.map(g => `<a class="btn outline" href="#strategies" data-jump="goal-${g.id}">${g.short}</a>`).join('');
  $('askedPick').innerHTML = ASKED.map(([id, t]) => `<a href="#strategies" data-jump="${id}">${t}</a>`).join('');
  const planSet = '<div class="planset"><button type="button" class="btn primary" data-plankeep>Make this my plan</button><p class="caption" data-plankeepnote role="status"></p></div>';
  const stratCard = (g, pre) => ([key, name, how, good, watch, links]) => `<article class="card strat jump" id="${pre}-${key}" data-min="${lvOf(key)}" tabindex="-1"><span class="lvtag">${LV_TAG[lvOf(key)]}</span><${pre === 's' ? 'h3' : 'h2 class="t3"'}>${name}</${pre === 's' ? 'h3' : 'h2'}><p>${how}</p>
      <dl><div><dt>Good when</dt><dd>${good}</dd></div><div><dt>Watch for</dt><dd>${watch}</dd></div></dl>${key in SOON ? `<p class="caption" data-soon="${SOON[key]}"></p>` : ''}
      <div class="links">${links.map(stratLink).join('')}</div>${PLShare.one('goal-' + g.id, 'gs-' + key, 'strategy', name, 'A buying strategy in plain words, from Keylight, a free homebuying guide.')}</article>`;
  $('stratBody').innerHTML = GOALS.map((g, i) => `<div class="band${i % 2 ? ' alt' : ''} jump" id="goal-${g.id}" tabindex="-1"><div class="wrap">
    <div class="band-head"><div><p class="eyebrow">Goal ${i + 1} of ${GOALS.length}</p><h2>${g.name}</h2><p class="muted">${g.sub} <a href="#goal-${g.id}" aria-label="${g.name}: this goal on its own page">This goal on its own page</a></p></div>${g.id === 'keep' ? planSet : ''}</div>
    <div class="strats">${g.list.map(stratCard(g, 's')).join('')}</div><p class="more" data-more="${g.id}"></p></div></div>`).join('');
  document.querySelector('[data-view="strategies"]').insertAdjacentHTML('afterend', GOALS.map(g => `<section data-view="goal-${g.id}" hidden>
    <div class="page-head"><div class="wrap"><div class="crumbs"><a href="#home">Home</a> / <a href="#strategies">Buying strategies</a> / ${g.short}</div><h1>${g.name}</h1>
      <p class="lead">${g.sub} All ${g.list.length} strategies are here, basics first. Each one says when it fits, what to watch for, and which tool runs your numbers.</p>${g.id === 'keep' ? planSet : ''}</div></div>
    <div class="wrap" style="padding-block:32px 24px"><div class="strats">${[...g.list].sort((a, b) => LV_ORDER.indexOf(lvOf(a[0])) - LV_ORDER.indexOf(lvOf(b[0]))).map(stratCard(g, 'gs')).join('')}</div></div>
    <div class="wrap" style="padding-block:16px 64px"><h2>Other goals</h2><div class="goalpick" style="margin-top:16px">${GOALS.filter(x => x !== g).map(x => `<a class="btn outline" href="#goal-${x.id}">${x.short}</a>`).join('')}<a class="btn outline" href="#strategies">All strategies</a></div></div></section>`).join(''));
  views.push(...document.querySelectorAll('[data-view^="goal-"]'));
  $('goalCards').innerHTML = GOALS.map((g, i) => `<a class="card sec" href="#strategies" data-jump="goal-${g.id}"><div class="body"><span class="no">Goal ${i + 1}</span><h3>${g.short}</h3><p>${g.sub}</p><span class="count">${g.list.length} strategies, ${goalTools(g)} tools</span></div></a>`).join('');
  $('stratCount').textContent = GOALS.reduce((n, g) => n + g.list.length, 0);
  const stratView = document.querySelector('[data-view="strategies"]'), allKeys = GOALS.flatMap(g => g.list.map(s => s[0]));
  const lvCount = l => allKeys.filter(k => LV_ORDER.indexOf(lvOf(k)) <= LV_ORDER.indexOf(l)).length;
  const plural = (n, w) => n + ' ' + w + (n === 1 ? 'y' : 'ies');
  $('stratLevels').innerHTML = LV_ORDER.map(l => `<button type="button" data-lv="${l}"><b>${LV_NAME[l]}</b><span>${LV_SAY[l](lvCount(l))}</span></button>`).join('');
  let stratLevel = 'simple';
  const setStratLevel = l => { stratLevel = l; stratView.dataset.level = l; const at = LV_ORDER.indexOf(l), total = allKeys.length;
    document.querySelectorAll('#stratLevels [data-lv]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lv === l));
    $('stratShown').textContent = at === 2 ? `Showing all ${total} strategies and every closer look.` : `Showing ${lvCount(l)} of ${total} strategies. A link to a deeper one opens its level for you.`;
    GOALS.forEach(g => { const by = LV_ORDER.map(x => g.list.filter(s => lvOf(s[0]) === x).length), shown = by.slice(0, at + 1).reduce((a, b) => a + b, 0), next = by.findIndex((n, i) => i > at && n > 0);
      document.querySelector(`[data-more="${g.id}"]`).innerHTML = next < 0 ? '' : `Showing ${shown} of ${g.list.length}. <button type="button" class="btn outline small" data-lv="${LV_ORDER[next]}" data-goal="${g.id}">Show ${by[next]} more at ${LV_NAME[LV_ORDER[next]]}</button>`; });
    const left = total - lvCount(l), looks = at === 0 ? 'co-buying, two to four units and a second unit on the lot' : 'two to four units and a second unit on the lot';
    $('stratMore').hidden = at === 2;
    if (at < 2) { $('stratMoreHead').textContent = `${plural(left, 'more strateg')} at the deeper levels`;
      $('stratMoreText').textContent = `Plus closer looks at ${looks}.`;
      $('stratMoreBtns').innerHTML = (at === 0 ? `<button type="button" class="btn primary" data-lv="explore" data-top="1">Show Explore</button>` : '') + `<button type="button" class="btn ${at === 0 ? 'outline' : 'primary'}" data-lv="analyze" data-top="1">Show everything</button>`; }
    let n = 0; stratView.querySelectorAll('.band').forEach(b => { if (b.hidden || getComputedStyle(b).display === 'none') return; b.classList.toggle('alt', n++ % 2 === 1); }); };
  stratView.addEventListener('click', e => { const b = e.target.closest('button[data-lv]'); if (!b) return; const was = LV_ORDER.indexOf(stratLevel), goal = b.dataset.goal, top = b.dataset.top;
    setStratLevel(b.dataset.lv);
    const first = goal ? [...$('goal-' + goal).querySelectorAll('.strat')].find(c => LV_ORDER.indexOf(c.dataset.min) > was) : top ? $('stratLevelWrap') : null;
    if (first) { first.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: goal ? 'center' : 'start'}); first.focus({preventScroll: true}); } });
  setStratLevel('simple');
  let jumpTo = null;
  const showJump = () => { const el = jumpTo && $(jumpTo); jumpTo = null; if (!el) return;
    const need = (el.closest('[data-min]') || {dataset: {}}).dataset.min; if (need && LV_ORDER.indexOf(need) > LV_ORDER.indexOf(stratLevel)) setStratLevel(need);
    el.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); el.focus({preventScroll: true}); };
  document.addEventListener('click', e => { const a = e.target.closest('[data-jump]'); if (!a) return;
    jumpTo = a.dataset.jump; if (NAV.same(a)) { e.preventDefault(); showJump(); } });
  const planNote = () => { const keep = (PLStore.get('goal') || {}).plan === 'keep';
    document.querySelectorAll('[data-plankeep]').forEach(b => { b.hidden = keep; }); const say = keep ? 'This is your plan. The tools lead with what could pass to your family.' : 'The tools will then lead with what could pass to your family.';
    document.querySelectorAll('[data-plankeepnote]').forEach(p => { p.textContent = say; }); };
  document.querySelectorAll('[data-plankeep]').forEach(b => b.addEventListener('click', () => { PLStore.set('goal', {plan: 'keep'}); planNote(); }));
  const GLO = window.GLOSSARY, letter = t => t.t[0].toUpperCase(), letters = [...new Set(GLO.map(letter))];
  $('gloLetters').innerHTML = letters.map(l => `<a href="#glossary" data-term-go="az-${l}" aria-label="Terms that start with ${l}">${l}</a>`).join('');
  $('gloList').innerHTML = letters.map(l => `<section><h2 id="t-az-${l}" tabindex="-1">${l}</h2><dl>${GLO.filter(t => letter(t) === l).map(t => `<div id="t-${t.k}" tabindex="-1"><dt>${esc(t.t)}</dt><dd>${esc(t.say)} <a href="#${t.part}" data-gq="${t.q}" aria-label="Full answer about ${esc(t.t)}">Full answer</a></dd></div>`).join('')}</dl></section>`).join('');
  let termTo = null;
  const showTerm = () => { const el = termTo && $('t-' + termTo); termTo = null; if (!el) return; el.scrollIntoView({behavior: 'auto', block: 'start'}); el.focus({preventScroll: true}); };
  document.addEventListener('click', e => { const a = e.target.closest('a[data-term-go]'); if (!a) return;
    termTo = a.dataset.termGo; if (NAV.now() === 'glossary') { e.preventDefault(); showTerm(); } });
  const READ = ['home', 'guide', 'strategies', ...GOALS.map(g => 'goal-' + g.id), 'news-rate', 'for-agents', 'free-class', 'get-started', 'services'];
  const glossNow = () => { const v = views.find(x => !x.hidden); if (v && READ.includes(v.dataset.view)) window.PLGloss.scan(v); };
  document.addEventListener('click', e => { if (!e.target.closest('.gloss,.glosspop')) setTimeout(glossNow, 60); });
  const STATIC = views.map(v => v.dataset.view).filter(v => v !== 'guide');
  const FRAME = {calculator: 'affFrame', 'rent-or-buy': 'rbFrame', investor: 'invFrame'};
  const frameOf = v => $(FRAME[v] || 'f-' + v);
  let covCounty = '';
  const loadMap = () => window.CA_MAP ? Promise.resolve() : new Promise((r, x) => { const s = document.createElement('script'); s.src = 'camap.js'; s.onload = r; s.onerror = x; document.body.append(s); });
  async function renderCoverage() {
    await loaded; try { await loadMap(); } catch (e) { $('covMap').innerHTML = '<p class="muted">The map did not load. The table below has the same information.</p>'; }
    const feeds = window.REGION.listingFeeds, on = feeds.filter(f => f.live), M = window.CA_MAP, names = window.REGION.counties.map(c => c.name), list = a => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
    const main = c => on.filter(f => f.counties.includes(c)), shared = c => on.filter(f => (f.shared || []).includes(c)), kind = c => main(c).length ? 'full' : shared(c).length ? 'part' : 'none';
    const N = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'][on.length] || on.length, covered = names.filter(c => kind(c) !== 'none').length;
    $('covLead').textContent = on.length ? `${N} California listing service${on.length === 1 ? ' feeds' : 's feed'} the home search on Porchlight. Together they reach ${covered} of the state's ${names.length} counties.` : 'Home listings are on the way.';
    $('covPick').innerHTML = '<option value="">Choose a county</option>' + names.map(c => `<option${c === covCounty ? ' selected' : ''}>${c}</option>`).join('');
    const AT = {bareis: [8, 222, 'end', 50, 176], sfar: [42, 300, 'end', 92, 280], mlslistings: [84, 408, 'end', 150, 392], metrolist: [292, 178, 'start', 196, 203], crmls: [434, 512, 'middle']};
    if (M) {
      const key = c => feeds.filter(f => f.live && (f.counties.includes(c) || (f.shared || []).includes(c))).map(f => f.id).join();
      $('covMap').innerHTML = `<svg viewBox="-64 -4 ${M.w + 68} ${M.h + 8}" role="img" aria-label="Map of California counties by listing service. The table below lists the same counties."><g class="cty">${Object.entries(M.counties).map(([c, d]) => `<path d="${d}" data-c="${c}" class="${kind(c)}"><title>${c} County: ${main(c).length ? list(main(c).map(f => f.name)) : shared(c).length ? 'shared through ' + list(shared(c).map(f => f.name)) : 'outside these areas'}</title></path>`).join('')}</g>
        <g class="edge">${M.borders.filter(b => key(b[0]) !== key(b[1])).map(b => `<path d="${b[2]}"/>`).join('')}</g><path id="covSel" class="sel" d=""/>
        <g class="lab">${on.filter(f => AT[f.id]).map(f => { const [x, y, a, tx, ty] = AT[f.id]; return `${tx ? `<path d="M${x + (tx < x ? -6 : 6)},${y - 6}L${tx},${ty}"/><circle cx="${tx}" cy="${ty}" r="3.5"/>` : ''}<text x="${x}" y="${y}" text-anchor="${a}" class="${tx ? '' : 'in'}">${f.name}</text>`; }).join('')}</g></svg>`;
    }
    $('covTable').innerHTML = '<thead><tr><th>Listing service</th><th>Main counties</th></tr></thead><tbody>' + feeds.map(f => `<tr><td><strong>${f.name}</strong>${f.full.startsWith(f.name) ? '' : `<br><span class="caption">${f.full}</span>`}</td><td>${f.live ? list(f.counties) + (f.shared ? `<br><span class="caption">Through data sharing: ${list(f.shared)}</span>` : '') : 'Not connected yet'}</td></tr>`).join('') + '</tbody>';
    const show = c => { covCounty = c; $('covPick').value = c; if (M) $('covSel').setAttribute('d', M.counties[c] || '');
      const m = main(c).map(f => f.name), s = shared(c).map(f => f.name);
      $('covAns').innerHTML = !c ? '<p class="muted">Pick from the list, or select a county on the map.</p>' : m.length ? `<h3>Yes, ${c} County is covered</h3><p class="muted">Homes there come from ${list(m)}.</p>` : s.length ? `<h3>Yes, through sharing</h3><p class="muted">Homes in ${c} County are posted in a neighboring service, which shares them with ${list(s)}.</p>` : `<h3>${c} County is outside these areas</h3><p class="muted">Some homes there may still appear. A local agent can send you the rest, and every calculator on this site works for any California county.</p>`; };
    $('covPick').onchange = e => show(e.target.value);
    $('covMap').onclick = e => { const p = e.target.closest('[data-c]'); if (p) show(p.dataset.c); };
    show(covCounty);
  }

  let moved = false;
  document.querySelector('a.skip').addEventListener('click', e => { e.preventDefault(); $('main').focus(); $('main').scrollIntoView(); });
  function route() {
    const h = NAV.now() || 'home', at = NAV.at ? NAV.at() : {}; // at: a question, strategy or term named in the address
    gqTo = gqTo || at.gq || null; jumpTo = jumpTo || at.jump || null; termTo = termTo || at.term || null;
    const name = bySlug[h] ? 'guide' : STATIC.includes(h) ? h : 'home';
    const aimed = !!((name === 'guide' && gqTo) || jumpTo || (name === 'glossary' && termTo));
    views.forEach(v => v.hidden = v.dataset.view !== name);
    if (name === 'guide') renderGuide(h);
    const f = frameOf(name); if (f && !f.src) settled.then(() => { if (!f.closest('[data-view]').hidden) openFrame(f); });

    if (name === 'account') renderAccount();
    if (name === 'coverage') renderCoverage();
    if (name === 'strategies') planNote();
    document.querySelectorAll('nav.main a').forEach(a => {
      const n = a.dataset.nav, t = TOOLS.find(x => x.id === name);
      const on = name === 'guide' ? n === 'guide' : n === name || (n === 'strategies' && name.startsWith('goal-')) || (t && n === (t.group === 'agent' ? 'for-agents' : 'calculators'));
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = (name === 'guide' ? bySlug[h].title + ' · ' : name === 'home' ? '' : document.querySelector(`[data-view="${name}"] h1`).textContent + ' · ') + 'Keylight homebuying guide';
    window.scrollTo(0, 0);
    showJump();
    if (name === 'guide') showGq(); else gqTo = null;
    if (name === 'figures') drawFigures();
    if (name === 'glossary') showTerm(); else termTo = null;
    window.PLGloss.close(); glossNow();
    if (moved && !aimed) { const t = document.querySelector(`[data-view="${name}"] h1`); if (t) { t.tabIndex = -1; t.focus({preventScroll: true}); } }
    moved = true;
    if (NAV.done) NAV.done(h in window.PLPages ? h : 'home');
  }
  document.querySelectorAll('[data-placeholder]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
  NAV.listen(route);
  addEventListener('blur', () => { const f = document.activeElement; if (f && f.tagName === 'IFRAME') f.dataset.used = '1'; });
  loaded.then(() => { if (opened && settings) frames.forEach(f => { if (f.src && f !== $('calcFrame') && !f.dataset.used && !f.name) { f.removeAttribute('src'); if (!f.closest('[data-view]').hidden) openFrame(f); } }); });
  const frames = [$('affFrame'), $('calcFrame'), $('rbFrame'), $('invFrame'), ...TOOLS.filter(t => t.file).map(t => $('f-' + t.id))];
  const post = (f, m) => { try { f.src && f.contentWindow && f.contentWindow.postMessage(m, '*'); } catch (e) {} };
  const ROUTE_OK = h => bySlug[h] || STATIC.includes(h);
  let pendingAfford = null;
  addEventListener('message', e => {
    const f = frames.find(x => x.contentWindow === e.source);
    if (f && e.data && e.data.calcHeight) f.style.height = Math.max(600, e.data.calcHeight + 8) + 'px';
    if (!f || !e.data) return;
    const d = e.data;
    if (d.save && typeof d.tool === 'string') PLStore.set(d.tool, d.save);
    if (d.ready) { post(f, {shared: PLStore.all()}); sendTheme(f); }
    if (typeof d.go === 'string' && ROUTE_OK(d.go)) {
      if (d.go === 'calculator' && d.pass) { pendingAfford = d.pass; const a = $('affFrame'); if (a.src) giveAfford(); }
      if (typeof d.gq === 'string' && bySlug[d.go]?.questions.some(q => q.id === d.gq)) gqTo = d.gq;
      NAV.go(d.go);
    }
    if (f === frames[0] && e.data && e.data.affordState) affState = e.data.affordState;
    if (f === frames[0] && e.data && e.data.goLevel) setLevel(e.data.goLevel);
  });
  function giveAfford() { if (!pendingAfford) return; setLevel('explore'); post($('affFrame'), {setAfford: pendingAfford}); pendingAfford = null; }
  PLStore.subscribe(all => { frames.forEach(f => post(f, {shared: all})); if (!document.querySelector('[data-view="account"]').hidden) renderAccount(); planNote(); drawPlace(); if (!document.querySelector('[data-view="figures"]').hidden) drawFigures(); });
  loaded.then(drawPlace);
  function drawFigures() { const now = PLStore.get('place') || {}; PLFigures.draw({box: $('figBody'), county: window.REGION.counties.find(c => c.id === now.county) || null, name: id => (TOOLS.find(t => t.id === id) || {}).name || id}); }
  function showChecked() {
    document.querySelectorAll('[data-checked]').forEach(e => { e.innerHTML = PLFigures.line(e.dataset.checked, true); });
  }
  TOOLS.forEach(t => { const h = document.querySelector(`[data-view="${t.id}"] .page-head .lead`); if (h && !document.querySelector(`[data-checked="${t.id}"]`)) h.insertAdjacentHTML('afterend', `<div data-checked="${t.id}"></div>`); });
  [...TOOLS.map(t => t.id), ...GOALS.map(g => 'goal-' + g.id), 'strategies', 'calculators', 'news-rate', 'for-agents', 'glossary', 'free-class'].forEach(id => { const w = document.querySelector(`[data-view="${id}"] .page-head .wrap`); if (w) (w.querySelector(':scope>div:not(.crumbs):not(.placepick):not(.planset):not([data-checked])') || w).insertAdjacentHTML('beforeend', PLShare.row(id)); });
  showChecked();
  const placeBoxes = [...document.querySelectorAll('[data-place]')];
  function drawPlace() {
    const R = window.REGION, now = PLStore.get('place') || {}, c = R.counties.find(x => x.id === now.county), list = c ? R.cities.filter(x => x.county === c.id) : [], one = list.length === 1 && list[0].includesCounty;
    placeBoxes.forEach((box, i) => {
      if (!box.firstChild) box.innerHTML = `<label for="pl${i}">Where are you buying?</label><select id="pl${i}" data-pc></select><label for="pt${i}" data-tl>City</label><select id="pt${i}" data-pt></select><p class="caption" role="status"></p>`;
      const [pc, pt] = box.querySelectorAll('select');
      if (pc.options.length !== R.counties.length + 1) pc.innerHTML = '<option value="">California average</option>' + R.counties.map(x => `<option value="${x.id}">${esc(x.name)} County</option>`).join('');
      pc.value = c ? c.id : ''; const cities = list.length > 0 && !one; pt.hidden = box.querySelector('[data-tl]').hidden = !cities;
      pt.innerHTML = cities ? '<option value="">Another city, no city transfer tax listed</option>' + list.map(x => `<option>${esc(x.name)}</option>`).join('') : ''; if (cities) pt.value = now.city || '';
      const say = c ? `Every tool now starts from ${c.name} County: a ${R.loanLimitYear} loan limit of ${usd(c.limit)}, FHA ${usd(c.fha)}, property tax of about ${c.tax.toFixed(2)}% a year${c.price ? `, and a median home price of ${usd(c.price)}` : ''}. Anything you type yourself stays.` : 'Choose once, and every tool uses your county’s home prices, loan limits and taxes. You can change it in any tool.';
      const p = box.querySelector('p'); if (p.textContent !== say) p.textContent = say;
    });
  }
  document.addEventListener('change', e => { const box = e.target.closest('[data-place]'); if (!box) return;
    const id = box.querySelector('[data-pc]').value, only = window.REGION.cities.find(x => x.county === id && x.includesCounty);
    PLStore.set('place', {county: id, city: only ? only.name : e.target.matches('[data-pt]') ? e.target.value : ''}); });
  const usd = n => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
  const SAY = {
    afford: s => s.touched && s.price && `Estimated price ${usd(s.price)}, at about ${usd(s.pay)} a month`,
    budget: s => s.touched && s.pay > 0 && `A payment you would be comfortable with: about ${usd(s.pay)} a month`,
    wait: s => s.touched && (s.months === 0 ? `You already have ${s.target}% down` : s.months == null ? `${s.target}% down is more than 40 years away at this pace` : `${s.target}% down in about ${s.months} month${s.months === 1 ? '' : 's'}`),
    compare: s => s.touched && `Lowest full cost: ${s.low}, about ${usd(s.all)} a month`,
    income: s => s.touched && `${usd(s.total)} a month may count, with ${usd(s.debts)} of monthly debts`,
    cash: s => s.touched && (s.ok ? `${usd(s.down)} down, ${usd(s.points)} in points, ${usd(s.payoff || 0)} to debt. Debt-to-income ${s.dti}%` : 'No mix fits yet with these numbers'),
    offer: s => s.touched && `Offer ${usd(s.price)}, likely value ${usd(s.value)}${s.gap > 0 ? `, gap ${usd(s.gap)}` : ''}`,
    neighborhood: s => s.touched && `Best fit so far: ${s.top}, ${s.score} out of 100`,
    programs: s => s.touched && (s.matches.length ? 'Worth asking about: ' + s.matches.join(', ') : 'No clear match yet'),
    'my-rate': s => s.touched && (s.jumbo ? 'A jumbo loan, priced by each lender in its own way' : `Pricing charges of ${s.total.toFixed(3)}% of the loan, about ${usd(s.cash)}, ${Math.abs(s.diff) < 0.0005 ? 'the same as' : s.diff > 0 ? s.diff.toFixed(3) + '% more than' : (-s.diff).toFixed(3) + '% less than'} the published-rate borrower`),
    optimizer: s => s.touched && (s.ok ? `For a ${usd(s.price)} home: payment from ${usd(s.pay)}, cash from ${usd(s.cash)}. Highest price ${usd(s.max)}` : s.max ? `Highest price that fits: ${usd(s.max)}` : 'No plan fits yet with these numbers'),
    'multi-unit': s => s.touched && `${s.units} units at ${usd(s.price)}: ${s.net < 0 ? 'rent could cover the payment' : `about ${usd(s.net)} a month to live there after rent`}`,
    'fha-va': s => s.touched && `Looked at ${s.kind === 'va' ? 'a VA' : 'an FHA'} loan`,
    deal: s => s.touched && `${s.done} of ${s.total} tasks done, closing ${s.close}`,
    contract: s => s.used && !s.sample && `${s.flags} points to check, ${s.missing} protections not found`,
    listing: s => s.touched && `Seller credit ${usd(s.credit)}`,
    place: s => { const c = window.REGION.counties.find(x => x.id === s.county); return c && `Buying in ${s.city && s.city !== c.name ? s.city + ', ' : ''}${c.name} County`; },
    rate: s => { const t = [['home', 'conventional'], ['fha', 'FHA'], ['va', 'VA'], ['investor', 'rental'], ['dscr', 'DSCR']].filter(([k]) => s[k]).map(([k, n]) => `${s[k]}% ${n}`); return t.length && 'Rate you entered: ' + t.join(', '); },
    quiz: s => s.touched && s.finished?.length && 'Finished: ' + ['simple', 'explore', 'analyze'].filter(l => s.finished.includes(l)).map(l => l[0].toUpperCase() + l.slice(1)).join(', '),
    ready: s => s.score > 0 && `Readiness score ${s.score} out of 100`,
    goal: s => s.plan === 'keep' ? 'Your plan: keep the home for life and pass it on' : s.plan === 'sell' ? 'Your plan: sell or move later' : '',
  };
  const TOOL_OF = {afford: 'calculator', rate: 'calculator', place: 'county-costs', ready: 'ready-score', goal: 'rent-or-buy'};
  const lines = () => Object.entries(SAY).map(([k, f]) => { const s = PLStore.get(k), t = s && f(s); return t ? [TOOLS.find(x => x.id === (TOOL_OF[k] || k)), t] : null; }).filter(Boolean);
  function renderAccount() {
    const L = lines();
    $('acctBody').innerHTML = L.length ? '<div class="scroll"><table><tbody>' + L.map(([t, x]) => `<tr><td><a href="#${t.id}">${t.name}</a></td><td>${esc(x)}</td></tr>`).join('') + '</tbody></table></div>' : '<p class="muted">Nothing yet. Change a number in any tool and the result appears here. <a href="#calculators">See the tools</a></p>';
    $('acctCopy').disabled = $('acctClear').disabled = !L.length;
  }
  $('acctCopy').addEventListener('click', async () => {
    const text = 'My homebuying numbers (estimates only)\n' + lines().map(([t, x]) => `${t.name}: ${x}`).join('\n');
    try { await navigator.clipboard.writeText(text); $('acctNote').textContent = 'Copied. Paste it somewhere safe.'; } catch (e) { $('acctNote').textContent = 'Copy was blocked. Select the results above and copy them.'; }
  });
  $('acctClear').addEventListener('click', async () => {
    closeFrames();
    affState = null; sentKey = ''; await new Promise(r => setTimeout(r, 150)); await PLStore.clear();
    renderAccount(); $('acctNote').textContent = 'Cleared.';
  });
  let affState = null, sentKey = '';
  const level = {simple: $('lvSimple'), explore: $('lvExplore'), analyze: $('lvAnalyze')};
  function setLevel(l) {
    Object.entries(level).forEach(([k, b]) => b.setAttribute('aria-selected', k === l));
    const an = l === 'analyze';
    $('calcFrame').hidden = $('analyzeNote').hidden = $('stratHead').hidden = !an;
    const a = $('affFrame'); openFrame(a); a.contentWindow && a.contentWindow.postMessage({level: l}, '*');
    if (!an) return;
    const c = $('calcFrame');
    const key = JSON.stringify(affState);
    const push = () => { if (!affState || key === sentKey) return; sentKey = key; c.contentWindow.postMessage({setInputs: affState}, '*'); };
    const govt = affState && (affState.program === 'fha' || affState.program === 'va');
    $('analyzeProg').hidden = !govt;
    if (!c.src) { openFrame(c); c.addEventListener('load', () => setTimeout(push, 60), {once: true}); } else push();
  }
  Object.entries(level).forEach(([k, b]) => b.addEventListener('click', () => setLevel(k)));
  $('affFrame').addEventListener('load', () => { const cur = Object.keys(level).find(k => level[k].getAttribute('aria-selected') === 'true'); $('affFrame').contentWindow.postMessage({level: cur}, '*'); giveAfford(); });
  const sendTheme = f => { try { f.contentWindow && f.contentWindow.postMessage({theme: document.documentElement.getAttribute('data-theme')}, '*'); } catch (e) {} };
  frames.forEach(f => f.addEventListener('load', () => sendTheme(f)));
  new MutationObserver(() => frames.forEach(sendTheme)).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  function need(id, ok, msg) { $(id + 'Err').textContent = ok ? '' : msg; if (!ok) $(id).setAttribute('aria-invalid', 'true'); else $(id).removeAttribute('aria-invalid'); return ok; }
  function finish(form, doneId, subject, body) {
    const mail = 'mailto:' + CONTACT + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    const d = $(doneId);
    d.innerHTML = `<h3>Almost done</h3>
      <p class="muted">This preview does not send requests on its own yet. Send the message below to <b>${CONTACT}</b> and David will reply.</p>
      <pre class="msg"></pre>
      <div class="btns"><a class="btn primary" href="${mail}">Open in my email</a><button class="btn outline" type="button" data-copy>Copy message</button><button class="btn outline" type="button" data-again>Start over</button></div>
      <p class="caption" data-copied role="status"></p>`;
    d.querySelector('pre').textContent = 'To: ' + CONTACT + '\nSubject: ' + subject + '\n\n' + body;
    d.querySelector('[data-copy]').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(body); d.querySelector('[data-copied]').textContent = 'Copied. Paste it into an email to ' + CONTACT + '.'; }
      catch (e) { d.querySelector('[data-copied]').textContent = 'Copy was blocked. Select the message above and copy it.'; }
    });
    d.querySelector('[data-again]').addEventListener('click', () => { d.classList.remove('show'); form.hidden = false; form.querySelector('input').focus(); });
    form.reset(); form.hidden = true; d.classList.add('show'); const t = d.querySelector('h3'); t.tabIndex = -1; t.focus();
  }
  $('classForm').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('cName').value.trim(), m = $('cEmail').value.trim();
    const ok = [need('cName', n, 'Please add your name.'), need('cEmail', validEmail(m), 'Please add a valid email.')].every(Boolean);
    if (!ok) { e.target.querySelector('[aria-invalid=true]').focus(); return; }
    finish(e.target, 'classDone', 'Free homebuying class: save my seat', `Hi David,\n\nPlease save me a seat at the next "From renting to keys" class${classLine() ? ` (${classLine()})` : ''}.\n\nName: ${n}\nEmail: ${m}\nFormat: ${$('cFormat').value}\n`);
  });
  $('fuForm').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('fName').value.trim(), m = $('fEmail').value.trim();
    const ok = [need('fName', n, 'Please add your name.'), need('fEmail', validEmail(m), 'Please add a valid email.'), need('fOk', $('fOk').checked, 'Please confirm we may contact you.')].every(Boolean);
    if (!ok) { e.target.querySelector('[aria-invalid=true]').focus(); return; }
    const ph = $('fPhone').value.trim(), msg = $('fMsg').value.trim();
    finish(e.target, 'fuDone', 'Private follow-up request: ' + $('fTopic').value,
      `Hi David,\n\nI would like a private follow-up.\n\nName: ${n}\nEmail: ${m}${ph ? '\nPhone: ' + ph : ''}\nWhere I am: ${$('fStage').value}\nTopic: ${$('fTopic').value}${msg ? '\n\n' + msg : ''}\n\nI agree to be contacted about this request.\n`);
  });

  route();
}
