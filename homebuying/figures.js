window.CHECKS = {
  rates: ['Sample mortgage rates', '2026-12-26'], conforming: ['Loan limits', '2026-12-26'], 'fha-limits': ['FHA loan limits', '2026-12-26'],
  'fha-mip': ['FHA mortgage insurance', '2026-12-26'], 'va-fee': ['VA funding fee and residual income tables', '2026-12-26'],
  'fannie-income': ['Income rules and debt limits', '2026-12-26'], programs: ['Special programs', '2026-12-26'],
  'property-tax': ['Property tax rates', '2026-12-26'], 'transfer-tax': ['Transfer taxes', '2026-12-26'], insurance: ['Average home insurance cost', '2026-12-26'],
  'federal-tax': ['Federal tax rules', '2026-12-26'], prop19: ['Proposition 19 allowance', '2026-12-26'], 'rent-cap': ['Rent limits', '2026-12-26'],
  contract: ['Purchase contract timelines', '2026-12-26'], licenses: ['License numbers', '2026-12-26'],
  'pricing-grid': ['Pricing charges and conventional down payments', '2026-12-28'], 'median-price': ['Median home prices', '2026-12-28'],
  'assistance': ['Down payment assistance terms', '2026-12-28'], 'student-loans': ['Student loan rules', '2026-12-28'], 'credit-models': ['Credit score models', '2026-12-28'],
  'life-events': ['Waiting periods, co-borrowers and residency rules', '2026-12-28'], 'home-insurance': ['California home insurance rules', '2026-12-28'],
  'property-kinds': ['Rules for wells, septic systems, short sales and repairs', '2026-12-28'],
  'condo-review': ['Condo building review rules', '2026-12-29'],
  'offer-rules': ['Seller credit, appraisal and buyer agreement rules', '2026-12-28'], 'gift-rules': ['Gift and deposit rules', '2026-12-28'],
};
window.PAGE_CHECKS = {
  mortgage: ['conforming', 'fha-mip', 'va-fee', 'fannie-income', 'pricing-grid', 'assistance', 'student-loans', 'credit-models', 'life-events'],
  'pay-income': ['fannie-income'], 'self-employed-income': ['fannie-income'], process: ['contract', 'home-insurance', 'property-kinds'], wealth: ['federal-tax', 'prop19'], risks: ['rent-cap'], agents: ['offer-rules'], pitfalls: ['gift-rules'],
  calculator: ['rates', 'conforming', 'fha-mip', 'va-fee', 'property-tax', 'insurance'], 'rent-or-buy': ['rates', 'property-tax', 'insurance', 'federal-tax', 'prop19', 'median-price'],
  investor: ['rates', 'conforming', 'property-tax', 'insurance', 'federal-tax', 'rent-cap', 'median-price'], cash: ['rates', 'conforming', 'property-tax', 'insurance', 'median-price'],
  optimizer: ['rates', 'conforming', 'fha-limits', 'fha-mip', 'va-fee', 'property-tax', 'insurance', 'pricing-grid', 'median-price'], 'my-rate': ['pricing-grid', 'conforming', 'median-price'],
  income: ['fannie-income'], programs: ['programs'], 'fha-va': ['rates', 'fha-limits', 'fha-mip', 'va-fee', 'property-tax', 'insurance', 'median-price'],
  'county-costs': ['conforming', 'fha-limits', 'property-tax', 'transfer-tax', 'median-price'], deal: ['contract', 'median-price'], contract: ['contract'],
  listing: ['rates', 'conforming', 'transfer-tax', 'property-tax', 'insurance', 'median-price'], offer: ['rates', 'conforming', 'fha-mip', 'va-fee', 'property-tax', 'insurance', 'median-price'],
  'multi-unit': ['rates', 'conforming', 'fha-limits', 'fha-mip', 'va-fee', 'property-tax', 'insurance', 'pricing-grid', 'median-price'],
  'deal-savers': ['rates', 'conforming', 'contract', 'offer-rules', 'gift-rules', 'home-insurance', 'property-kinds', 'condo-review'],
  wait: ['rates', 'conforming', 'property-tax', 'insurance', 'median-price'], compare: ['rates', 'conforming', 'property-tax', 'insurance', 'median-price'],
};
window.PLFigures = (() => {
  const usd = n => '$' + Math.round(n).toLocaleString('en-US'), pc = n => +n.toFixed(3) + '%';
  const nice = d => new Date(d + 'T12:00').toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'});
  function lastChecked(page) {
    const ids = (window.PAGE_CHECKS[page] || []).filter(k => window.CHECKS[k] && /^\d{4}-\d\d-\d\d$/.test(window.CHECKS[k][1])); if (!ids.length) return null;
    const when = ids.map(k => window.CHECKS[k][1]).sort()[0];
    return {when, nice: nice(when), what: ids.map(k => window.CHECKS[k][0].replace(/^(?!California|Proposition)[A-Z](?=[a-z])/, c => c.toLowerCase()))};
  }
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
  const line = (page, tool) => { const c = lastChecked(page), t = c && `<time datetime="${c.when}">${c.nice}</time>`; return !c ? '' : tool ? `<p class="caption checked">Figures last checked ${t}. <a href="#figures">See every figure and its source</a></p>` : `<p class="caption checked">Last checked ${t}: ${list(c.what)}.</p>`; };
  const ALL = 'Every tool with a payment';
  const ROWS = () => { const R = window.REGION, P = window.PRICING, G = window.GROWTH, A = window.ASSUME, B = P.creditBands;
    return [
    ['Prices and local figures', [
      {n: 'Home price', v: c => usd(c && c.price || R.medianPrice), d: c => c && c.price ? `Median in ${c.name} County` : c ? `California median. None was published for ${c.name} County` : 'California median', u: ['cash', 'optimizer', 'offer', 'listing', 'deal', 'wait', 'my-rate', 'county-costs', 'rent-or-buy', 'fha-va', 'multi-unit', 'investor', 'compare'], s: `California Association of REALTORS®, existing single-family homes, ${R.medianPriceAsOf}`, url: 'https://www.car.org/news-events/mediacenter/newsreleases/2026releases/november2026sales', k: 'median-price', x: 'Tools round it. The FHA and VA tool stops at the local FHA limit. Two to four unit, rental and side-by-side examples move by the same proportion.'},
      {n: 'Rent you pay now', v: () => usd(R.medianRent) + ' a month', d: () => 'California median', u: ['wait', 'multi-unit'], s: 'U.S. Census Bureau, American Community Survey, 2020 to 2024', url: 'https://www.census.gov/quickfacts/CA', on: '2026-12-28'},
      {n: 'Property tax', v: c => pc(c ? c.tax : R.propertyTaxPct) + ' a year', d: c => c ? `Average in ${c.name} County` : 'California average, rounded', u: ALL, s: 'State Board of Equalization, average rate by county, 2025-26', url: 'https://www.boe.ca.gov/legislative-research-and-stats/research-and-stats.htm', k: 'property-tax', x: 'Before parcel taxes and Mello-Roos.'},
      {n: 'Standard loan limit, one unit', v: c => usd(c ? c.limit : R.conformingBaseline), d: c => c ? `${c.name} County, ${R.loanLimitYear}` : `Most counties, ${R.loanLimitYear}`, u: ALL, s: 'Federal Housing Finance Agency', url: 'https://www.fhfa.gov/data/conforming-loan-limit', k: 'conforming'},
      {n: 'FHA loan limit, one unit', v: c => usd(c ? c.fha : R.fhaFloor), d: c => c ? `${c.name} County, ${R.loanLimitYear}` : `Lowest limit, ${R.loanLimitYear}`, u: ['fha-va', 'optimizer', 'county-costs', 'multi-unit', 'calculator'], s: 'U.S. Department of Housing and Urban Development', url: 'https://entp.hud.gov/idapp/html/hicostlook.cfm', k: 'fha-limits'},
      {n: 'County transfer tax', v: () => '$' + R.countyTransferPer1000.toFixed(2) + ' per $1,000 of price', u: ['county-costs', 'listing'], s: 'Title company customary practices guide, 2026', k: 'transfer-tax', x: `${R.cities.length} cities add their own. See <a href="#county-costs">county costs and limits</a>.`},
      {n: 'Growth in taxable value while you own', v: () => pc(R.taxValueCapPct) + ' a year at most', u: ['rent-or-buy', 'calculator', 'investor', 'wait'], s: "Proposition 13, Legislative Analyst's Office", url: 'https://lao.ca.gov/reports/2012/tax/property-tax-primer-112912.aspx', on: '2026-12-28'},
    ]],
    ['Sample rates', [
      ...[['30-year conventional', 'conventional'], ['30-year FHA', 'fha'], ['30-year VA', 'va'], ['30-year jumbo', 'jumbo'], ['30-year rental home', 'investorConventional'], ['Rental home, qualified on rent (DSCR)', 'dscr']].map(([n, k]) => ({n, v: () => pc(P[k]), e: true, u: k === 'conventional' ? ALL : k === 'investorConventional' || k === 'dscr' ? ['investor'] : k === 'jumbo' ? ['calculator', 'compare', 'offer'] : ['fha-va', 'calculator', 'optimizer', 'offer', 'multi-unit'], s: `Our sample, set near the ${P.survey}`, url: 'https://www.freddiemac.com/pmms', k: 'rates'})),
      {n: 'Added for credit score', v: () => B.map(b => `${b.label.replace(/^.*\((.*)\)$/, '$1')}: ${pc(b.add)}`).join('<br>'), e: true, u: ALL, x: `FHA and VA samples add ${B.map(b => pc(b.fhaAdd)).join(', ')}.`},
      {n: 'Added for the kind of home', v: () => `Condo ${pc(A.condoAddPct)}<br>Two to four units ${pc(A.unitsAddPct)}<br>Manufactured home ${pc(A.manufacturedAddPct)}`, e: true, u: ['calculator', 'optimizer', 'compare', 'multi-unit'], s: "Our estimate, from Fannie Mae's pricing charges turned into a rate", url: 'https://singlefamily.fanniemae.com/media/9391/display', k: 'pricing-grid'},
      {n: 'What one point does to the rate', v: () => pc(A.pointPct) + ' lower', e: true, u: ['cash', 'optimizer', 'my-rate', 'listing', 'offer', 'deal-savers'], x: 'Real pricing changes every day and by lender.'},
    ]],
    ['Loan rules and mortgage insurance', [
      {n: 'Smallest down payment', v: () => 'Conventional 3%, or 5% on larger loans<br>FHA 3.5%<br>VA 0%', u: ALL, s: 'Fannie Mae Eligibility Matrix, HUD Handbook 4000.1 and VA', url: 'https://singlefamily.fanniemae.com/media/20786/display', k: 'pricing-grid', x: 'Jumbo loans use 20%, which is our estimate. Lenders set their own.'},
      {n: 'Highest debt-to-income ratio', v: () => `Conventional ${A.dtiPct}%<br>FHA 50%<br>VA 50%<br>Jumbo 43%`, e: true, u: ['calculator', 'cash', 'optimizer', 'multi-unit', 'deal-savers'], x: 'Common limits. Software can accept more or less, and lenders set their own.'},
      {n: 'Conventional mortgage insurance', v: () => '0.28% to 0.85% of the loan a year with good credit', e: true, u: ALL, x: 'It depends on the down payment and rises to about two and a half times as much with a lower score. Below 20% down only.'},
      {n: 'Mortgage insurance in Rent or buy', v: () => pc(A.quickMiPct) + ' of the loan a year', e: true, u: ['rent-or-buy']},
      {n: 'FHA mortgage insurance', v: () => '1.75% up front<br>0.50% to 0.75% a year', u: ['fha-va', 'calculator', 'optimizer', 'offer', 'multi-unit'], s: 'HUD Handbook 4000.1, Appendix 1.0', url: 'https://www.hud.gov/hud-partners/single-family-handbook-4000-1', k: 'fha-mip'},
      {n: 'VA funding fee, first use', v: () => '2.15%, 1.5% or 1.25% of the loan', u: ['fha-va', 'calculator', 'optimizer', 'offer', 'multi-unit'], s: 'U.S. Department of Veterans Affairs', url: 'https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/', k: 'va-fee', x: 'By down payment: under 5%, 5% or more, 10% or more. Some veterans pay none.'},
      {n: 'Savings a lender wants for a rental', v: () => A.reserveMonths + ' months of payments', e: true, u: ['investor']},
    ]],
    ['Costs of owning', [
      {n: 'Home insurance', v: () => usd(R.insurancePer300k) + ' a year for each $300,000 of coverage', u: ALL, s: 'Insurance.com, California average, 2026', url: 'https://www.insurance.com/california-homeowners-insurance', k: 'insurance', x: `We count ${R.dwellingSharePct}% of the price as the building, which is our estimate. High-fire areas can cost several times more.`},
      {n: 'Insurance on a rental', v: () => `${Math.round((R.landlordInsuranceMultiplier - 1) * 100)}% more than a home you live in`, e: true, u: ['investor', 'multi-unit']},
      {n: 'Closing costs for a buyer', v: () => pc(R.closingCostPct) + ' of the price', e: true, u: ALL, x: 'Freddie Mac gives 2% to 5% as the usual range.'},
      {n: 'Upkeep', v: () => pc(R.maintenancePct) + ' of the price a year', e: true, u: ['calculator', 'rent-or-buy', 'wait', 'compare', 'multi-unit'], x: 'A common rule of thumb. Older homes need more. Compare homes uses half for a condo, because dues cover the building.'},
      {n: 'Utilities', v: () => usd(R.utilitiesMonthly) + ' a month', e: true, u: ['calculator']},
      {n: 'Upkeep and higher bills in the budget', v: () => usd(A.upkeepMonthly) + ' a month', e: true, u: ['budget']},
      {n: 'Extra utilities compared with renting', v: () => usd(A.extraUtilities) + ' a month', e: true, u: ['rent-or-buy']},
      {n: 'Renters insurance', v: () => usd(A.rentersInsurance) + ' a year', e: true, u: ['rent-or-buy']},
      {n: 'Costs to sell', v: () => pc(R.sellingCostPct) + ' of the price', e: true, u: ['rent-or-buy', 'calculator', 'wait', 'compare', 'multi-unit', 'investor'], x: 'Agent fees are negotiable and set by you and your agent.'},
      {n: 'Replacing big items', v: () => `Roof ${usd(A.roofCost)}, after ${A.roofYears} years<br>Heating and cooling ${usd(A.hvacCost)}, after ${A.hvacYears}<br>Water heater ${usd(A.waterHeaterCost)}, after ${A.waterHeaterYears}`, e: true, u: ['compare']},
      {n: 'Upkeep and utilities in the VA test', v: () => `${Math.round(A.vaUpkeepPerSqft * 100)} cents a square foot a month`, e: true, u: ['fha-va'], x: 'A common lender shortcut.'},
    ]],
    ['Growth and returns', [
      {n: 'Home price growth', v: () => pc(G.homePct) + ' a year', e: true, u: ['calculator', 'rent-or-buy', 'wait', 'compare', 'investor'], x: 'Not a forecast. Prices can fall.'},
      {n: 'Growth in insurance, dues and other costs', v: () => pc(G.costPct) + ' a year', e: true, u: ['calculator', 'rent-or-buy', 'wait', 'investor']},
      {n: 'Rent increases', v: () => pc(A.rentIncreasePct) + ' a year', e: true, u: ['rent-or-buy', 'wait', 'multi-unit', 'investor']},
      {n: 'What savings earn', v: () => pc(A.cashReturnPct) + ' a year', e: true, u: ['cash', 'wait']},
      {n: 'What invested money earns', v: () => `${pc(A.investReturnPct)} a year in Rent or buy<br>${pc(A.prepayReturnPct)} a year, less ${pc(A.riskHaircutPct)} for risk, in the points calculator`, e: true, u: ['rent-or-buy', 'calculator'], x: 'Not a promise. Investments can lose money.'},
      {n: 'Chance of refinancing early', v: () => pc(A.earlyRefiPct) + ' a year', e: true, u: ['calculator'], x: 'Used at Analyze to weigh points.'},
    ]],
    ['Taxes', [
      {n: 'Federal income tax rate', v: () => `${pc(A.fedTaxPct)} in Rent or buy<br>${pc(A.fedTaxInvestorPct)} for rentals and points`, e: true, u: ['rent-or-buy', 'investor', 'calculator'], x: 'Example brackets. Enter yours.'},
      {n: 'California income tax rate', v: () => pc(R.stateIncomeTaxPct), e: true, u: ['rent-or-buy', 'investor'], x: 'An example bracket. Enter yours.'},
      {n: 'Income and payroll tax in the VA test', v: () => pc(A.payTaxPct) + ' of pay', e: true, u: ['fha-va']},
      {n: 'Tax on investment returns', v: () => pc(A.returnTaxPct), e: true, u: ['calculator']},
      {n: 'Profit on your home free of federal tax', v: () => '$250,000, or $500,000 for a married couple', u: ['rent-or-buy'], s: 'Internal Revenue Service, Publication 523', url: 'https://www.irs.gov/publications/p523', k: 'federal-tax', x: 'If you owned and lived in it two of the last five years.'},
      {n: 'Proposition 19 family home allowance', v: () => usd(R.familyHomeAllowance), u: ['rent-or-buy'], s: 'State Board of Equalization, to February 15, 2027', url: 'https://www.boe.ca.gov/prop19/', k: 'prop19'},
      {n: 'Depreciation inside the mileage rate', v: () => `${Math.round(A.mileage2025 * 100)} cents a mile for 2025<br>${Math.round(A.mileage2024 * 100)} cents for 2024`, u: ['income'], s: 'Internal Revenue Service, standard mileage rates', on: ''},
      {n: 'Land share of a rental\'s price', v: () => pc(A.landPct), e: true, u: ['investor'], x: 'Land cannot be depreciated.'},
    ]],
    ['Rental homes', [
      {n: 'Time empty or unpaid', v: () => pc(A.vacancyPct) + ' of the rent', e: true, u: ['investor', 'multi-unit']},
      {n: 'Management', v: () => pc(A.managementPct) + ' of the rent', e: true, u: ['investor']},
      {n: 'Repairs', v: () => pc(A.repairsPct) + ' of the rent', e: true, u: ['investor']},
      {n: 'Savings for big replacements', v: () => pc(A.capitalPct) + ' of the rent', e: true, u: ['investor']},
      {n: 'Utilities the owner pays', v: () => usd(A.rentalUtilities) + ' a month', e: true, u: ['investor']},
    ]],
    ['Your budget and your offer', [
      {n: 'Example deal in Deal Savers', v: () => '$450,000 price<br>$430,000 appraisal<br>$90,000 down', e: true, u: ['deal-savers'], x: 'A made-up sale, based on a mortgage insurer\'s training for agents. The income, debts and cash are ours.'},
      {n: 'Take-home pay to keep unspent', v: () => pc(A.cushionPct), e: true, u: ['budget'], x: 'Our starting point, not a rule.'},
      {n: 'Most a home could be worth to you beyond money', v: () => pc(A.rentShareForHomePct) + ' of the rent', e: true, u: ['rent-or-buy'], x: 'Only you can set this. The money-only result always shows beside it.'},
      {n: 'Deposit due', v: () => A.depositDays + ' business days', u: ['deal'], s: 'California standard purchase contract, from published summaries', k: 'contract', x: 'Your own contract controls every date in this list.'},
      {n: 'Seller documents due', v: () => A.disclosureDays + ' days', u: ['deal'], s: 'California standard purchase contract, from published summaries', k: 'contract'},
      {n: 'Inspection, appraisal, loan and insurance contingencies', v: () => A.contingencyDays + ' days', u: ['deal'], s: 'California standard purchase contract, from published summaries', k: 'contract'},
      {n: 'Signing before closing', v: () => A.signingDays + ' business days', e: true, u: ['deal']},
      {n: 'Rate lock', v: () => A.lockDays + ' days', e: true, u: ['deal']},
    ]]]; };
  const date = r => r.k && window.CHECKS[r.k] ? window.CHECKS[r.k][1] : r.on || '';
  function draw({box, county, name}) {
    box.innerHTML = ROWS().map(([t, rows]) => `<section class="figgroup"><h2 class="t3">${t}</h2><div class="scroll card"><table class="figs"><thead><tr><th scope="col">Figure</th><th scope="col">Starts at</th><th scope="col">Where it comes from</th><th scope="col">Used in</th></tr></thead><tbody>${rows.map(r => {
      const d = date(r), src = r.s || 'Our estimate';
      return `<tr><th scope="row">${r.n}</th><td data-l="Starts at"><strong>${r.v(county)}</strong>${r.d ? `<small>${r.d(county)}</small>` : ''}</td><td data-l="Where it comes from">${r.e ? '<span class="est">Our estimate</span>' : ''}${r.s ? `<span>${r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${src}</a>` : src}</span>` : ''}${r.x ? `<small>${r.x}</small>` : ''}${d ? `<small>Checked ${nice(d)}</small>` : ''}</td><td data-l="Used in">${typeof r.u === 'string' ? r.u : r.u.map(k => `<a href="#${k}">${name(k)}</a>`).join(', ')}</td></tr>`; }).join('')}</tbody></table></div></section>`).join('');
  }
  return {draw, rows: ROWS, line, lastChecked, date};
})();
