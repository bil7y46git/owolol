window.REGIONS = {
  CA: {
    name: 'California',
    propertyTaxPct: 1.2,
    propertyTaxNote: 'New purchases in California are taxed at about 1% of the price plus local bonds, usually 1.1% to 1.3%.',
    taxValueCapPct: 2,
    insurancePer300k: 1653,
    dwellingSharePct: 60,
    landlordInsuranceMultiplier: 1.25,
    closingCostPct: 2,
    maintenancePct: 1,
    utilitiesMonthly: 400,
    sellingCostPct: 6,
    stateIncomeTaxPct: 9.3,
    stateTaxesCapitalGains: true,
    loanLimitYear: 2027,
    conformingBaseline: 855400,
    fhaFloor: 556010,
    unitLimits: {855400: [1095250, 1323900, 1645350], 897000: [1148350, 1388050, 1725050], 1006250: [1288200, 1557150, 1935150],
      1017750: [1302900, 1574900, 1957250], 1023500: [1310300, 1583800, 1968300], 1043050: [1335300, 1614100, 2005900],
      1063750: [1361800, 1646100, 2045700], 1143100: [1463400, 1768900, 2198300], 1283100: [1642875, 1985850, 2468025]},
    unitLimitMultiples: [1.2802, 1.5475, 1.9231],
    medianPrice: 856380,
    medianPriceAsOf: 'November 2026',
    medianRent: 2036,
    loansOffered: {fha: false, va: false},
    programsConfirmed: false,
    listingFeeds: [
      {id: 'crmls', name: 'CRMLS', full: 'California Regional Multiple Listing Service', live: true, counties: ['Butte', 'Colusa', 'Fresno', 'Glenn', 'Lake', 'Los Angeles', 'Madera', 'Mariposa', 'Merced', 'Orange', 'Riverside', 'San Bernardino', 'San Diego', 'San Luis Obispo', 'Ventura'], shared: ['Alameda', 'Contra Costa', 'Tuolumne']},
      {id: 'mlslistings', name: 'MLSListings', full: 'MLSListings Inc.', live: true, counties: ['Monterey', 'San Benito', 'San Mateo', 'Santa Clara', 'Santa Cruz']},
      {id: 'sfar', name: 'SFAR MLS', full: 'San Francisco Association of REALTORS®', live: true, counties: ['San Francisco']},
      {id: 'bareis', name: 'BAREIS', full: 'Bay Area Real Estate Information Services', live: true, counties: ['Marin', 'Mendocino', 'Napa', 'Solano', 'Sonoma']},
      {id: 'metrolist', name: 'MetroList', full: 'MetroList Services', live: true, counties: ['Amador', 'El Dorado', 'Madera', 'Merced', 'Nevada', 'Placer', 'Sacramento', 'San Joaquin', 'Stanislaus', 'Sutter', 'Yolo', 'Yuba']},
    ],
    counties: [
      ['Alameda', 1283100, 1283100, 1.220, 'BB'], ['Alpine', 855400, 738300, 1.030, 'XB'],
      ['Amador', 855400, 556010, 1.013, 'XB'], ['Butte', 855400, 556010, 1.113, 'XX'],
      ['Calaveras', 855400, 556010, 1.075, 'XX'], ['Colusa', 855400, 556010, 1.096, 'XX'],
      ['Contra Costa', 1283100, 1283100, 1.151, 'BB'], ['Del Norte', 855400, 556010, 1.037, 'XX'],
      ['El Dorado', 855400, 768200, 1.058, 'XX'], ['Fresno', 855400, 556010, 1.213, 'XS'],
      ['Glenn', 855400, 556010, 1.100, 'XX'], ['Humboldt', 855400, 556010, 1.093, 'XS'],
      ['Imperial', 855400, 556010, 1.171, 'XX'], ['Inyo', 855400, 563500, 1.050, 'XS'],
      ['Kern', 855400, 556010, 1.248, 'XS'], ['Kings', 855400, 556010, 1.070, 'XS'],
      ['Lake', 855400, 556010, 1.115, 'BB'], ['Lassen', 855400, 556010, 1.018, 'XX'],
      ['Los Angeles', 1283100, 1283100, 1.181, 'XS'], ['Madera', 855400, 556010, 1.122, 'XX'],
      ['Marin', 1283100, 1283100, 1.133, 'BB'], ['Mariposa', 855400, 556010, 1.031, 'XX'],
      ['Mendocino', 855400, 556010, 1.152, 'BB'], ['Merced', 855400, 556010, 1.074, 'XX'],
      ['Modoc', 855400, 556010, 1.000, 'XS'], ['Mono', 855400, 776250, 1.113, 'XS'],
      ['Monterey', 1006250, 1006250, 1.099, 'XS'], ['Napa', 1017750, 1017750, 1.102, 'BB'],
      ['Nevada', 855400, 664700, 1.052, 'XX'], ['Orange', 1283100, 1283100, 1.060, 'XS'],
      ['Placer', 855400, 768200, 1.068, 'XX'], ['Plumas', 855400, 556010, 1.095, 'XS'],
      ['Riverside', 855400, 690000, 1.165, 'XS'], ['Sacramento', 855400, 768200, 1.155, 'SS'],
      ['San Benito', 1283100, 1283100, 1.125, 'SS'], ['San Bernardino', 855400, 690000, 1.112, 'XS'],
      ['San Diego', 1143100, 1143100, 1.171, 'XS'], ['San Francisco', 1283100, 1283100, 1.174, 'BB'],
      ['San Joaquin', 855400, 678500, 1.122, 'XX'], ['San Luis Obispo', 1023500, 1023500, 1.090, 'XS'],
      ['San Mateo', 1283100, 1283100, 1.123, 'BB'], ['Santa Barbara', 1063750, 1063750, 1.067, 'XS'],
      ['Santa Clara', 1283100, 1283100, 1.193, 'SS'], ['Santa Cruz', 1283100, 1283100, 1.097, 'XX'],
      ['Shasta', 855400, 556010, 1.095, 'XX'], ['Sierra', 855400, 556010, 1.000, 'XX'],
      ['Siskiyou', 855400, 556010, 1.045, 'XX'], ['Solano', 855400, 685400, 1.179, 'BB'],
      ['Sonoma', 897000, 897000, 1.139, 'BB'], ['Stanislaus', 855400, 556010, 1.117, 'XS'],
      ['Sutter', 855400, 556010, 1.089, 'XS'], ['Tehama', 855400, 556010, 1.055, 'XX'],
      ['Trinity', 855400, 556010, 1.040, 'XX'], ['Tulare', 855400, 556010, 1.100, 'XS'],
      ['Tuolumne', 855400, 556010, 1.074, 'XX'], ['Ventura', 1043050, 1043050, 1.114, 'XS'],
      ['Yolo', 855400, 768200, 1.114, 'SS'], ['Yuba', 855400, 556010, 1.097, 'XS'],
    ].map(([name, limit, fha, tax, who]) => ({id: name.toLowerCase().replace(/ /g, '-'), name, limit, fha, tax, who})),
    medianPrices: {'alameda': 1280000, 'alpine': 0, 'amador': 479000, 'butte': 425000, 'calaveras': 462500, 'colusa': 0, 'contra-costa': 925000, 'del-norte': 315500, 'el-dorado': 659000, 'fresno': 425750, 'glenn': 360000, 'humboldt': 449950, 'imperial': 400000, 'inyo': 0, 'kern': 411000, 'kings': 382560, 'lake': 317500, 'lassen': 0, 'los-angeles': 931450, 'madera': 450000, 'marin': 1712500, 'mariposa': 330000, 'mendocino': 505000, 'merced': 412750, 'modoc': 0, 'mono': 1016000, 'monterey': 950000, 'napa': 840000, 'nevada': 550000, 'orange': 1400000, 'placer': 650000, 'plumas': 340000, 'riverside': 620000, 'sacramento': 543940, 'san-benito': 732500, 'san-bernardino': 499150, 'san-diego': 1020000, 'san-francisco': 2270000, 'san-joaquin': 550000, 'san-luis-obispo': 895000, 'san-mateo': 2150000, 'santa-barbara': 1500000, 'santa-clara': 1900000, 'santa-cruz': 1287500, 'shasta': 400000, 'sierra': 0, 'siskiyou': 324000, 'solano': 561000, 'sonoma': 830800, 'stanislaus': 502240, 'sutter': 423750, 'tehama': 380000, 'trinity': 112500, 'tulare': 401030, 'tuolumne': 353700, 'ventura': 940000, 'yolo': 570000, 'yuba': 422900},
    countyTransferPer1000: 1.10,
    cities: [
      {name: 'Alameda', county: 'alameda', tiers: [[Infinity, 12]], payer: 'X'},
      {name: 'Albany', county: 'alameda', tiers: [[Infinity, 15]], payer: 'X'},
      {name: 'Berkeley', county: 'alameda', tiers: [[1700000, 15], [Infinity, 25]], payer: 'X'},
      {name: 'Emeryville', county: 'alameda', tiers: [[1000000, 12], [2000000, 15], [Infinity, 25]], payer: 'X'},
      {name: 'Hayward', county: 'alameda', tiers: [[Infinity, 8.5]], payer: 'X'},
      {name: 'Oakland', county: 'alameda', tiers: [[300000, 10], [2000000, 15], [5000000, 17.5], [Infinity, 25]], payer: 'X'},
      {name: 'Piedmont', county: 'alameda', tiers: [[Infinity, 13]], payer: 'X'},
      {name: 'San Leandro', county: 'alameda', tiers: [[Infinity, 11]], payer: 'X'},
      {name: 'El Cerrito', county: 'contra-costa', tiers: [[Infinity, 12]], payer: 'X'},
      {name: 'Richmond', county: 'contra-costa', tiers: [[1000000, 7], [3000000, 12.5], [10000000, 25], [Infinity, 30]], payer: 'X'},
      {name: 'Culver City', county: 'los-angeles', tiers: [[1500000, 4.5], [3000000, 15], [10000000, 30], [Infinity, 40]], payer: 'S'},
      {name: 'Los Angeles', county: 'los-angeles', tiers: [[5400000, 4.5], [10900000, 44.5], [Infinity, 59.5]], payer: 'S'},
      {name: 'Pomona', county: 'los-angeles', tiers: [[Infinity, 2.2]], payer: 'S'},
      {name: 'Redondo Beach', county: 'los-angeles', tiers: [[Infinity, 2.2]], payer: 'S'},
      {name: 'Santa Monica', county: 'los-angeles', tiers: [[5000000, 3], [8000000, 6], [Infinity, 56]], payer: 'S'},
      {name: 'San Rafael', county: 'marin', tiers: [[Infinity, 2]], payer: 'S'},
      {name: 'Riverside', county: 'riverside', tiers: [[Infinity, 1.1]], payer: 'S'},
      {name: 'Sacramento', county: 'sacramento', tiers: [[Infinity, 2.75]], payer: 'X'},
      {name: 'San Francisco', county: 'san-francisco', tiers: [[250000, 5], [1000000, 6.8], [5000000, 7.5], [10000000, 22.5], [25000000, 55], [Infinity, 60]], payer: 'S', includesCounty: true},
      {name: 'Hillsborough', county: 'san-mateo', tiers: [[Infinity, 0.3]], payer: 'X'},
      {name: 'San Mateo', county: 'san-mateo', tiers: [[10000000, 5], [Infinity, 15]], payer: 'X'},
      {name: 'Mountain View', county: 'santa-clara', tiers: [[6000000, 3.3], [Infinity, 15]], payer: 'X'},
      {name: 'Palo Alto', county: 'santa-clara', tiers: [[Infinity, 3.3]], payer: 'X'},
      {name: 'San Jose', county: 'santa-clara', tiers: [[2300000, 3.3], [5000000, 10.8], [10000000, 13.3], [Infinity, 18.3]], payer: 'X'},
      {name: 'Santa Cruz', county: 'santa-cruz', tiers: [[1800000, 0], [2500000, 5], [3500000, 10], [4500000, 15], [Infinity, 20]], payer: 'X', marginal: true, cap: 200000},
      {name: 'Vallejo', county: 'solano', tiers: [[Infinity, 3.3]], payer: 'S'},
      {name: 'Cotati', county: 'sonoma', tiers: [[Infinity, 1.9]], payer: 'S'},
      {name: 'Petaluma', county: 'sonoma', tiers: [[Infinity, 2]], payer: 'S'},
      {name: 'Santa Rosa', county: 'sonoma', tiers: [[Infinity, 2]], payer: 'S'},
      {name: 'Woodland', county: 'yolo', tiers: [[Infinity, 1.1]], payer: 'S'},
    ],
    communityProperty: true,
    familyHomeAllowance: 1044586,
  },
};
window.REGION = window.REGIONS.CA;
window.REGION.counties.forEach(c => { c.price = window.REGION.medianPrices[c.id] || 0; });
window.PRICING = {
  asOf: 'December 2026',
  survey: 'Freddie Mac weekly average for a 30-year fixed loan (7.15% on Dec 17, 2026)',
  conventional: 7.125, fha: 6.875, va: 6.75, jumbo: 7.25,
  investorConventional: 7.875, dscr: 8.375,
  creditBands: [
    {id: 'excellent', label: 'Excellent (760 and up)', fico: 780, add: 0, fhaAdd: 0},
    {id: 'good', label: 'Good (720 to 759)', fico: 740, add: 0.25, fhaAdd: 0.125},
    {id: 'fair', label: 'Fair (680 to 719)', fico: 700, add: 0.5, fhaAdd: 0.25},
    {id: 'building', label: 'Building (620 to 679)', fico: 650, add: 0.875, fhaAdd: 0.375},
  ],
};
window.GROWTH = {homePct: 3.5, costPct: 3};
window.ASSUME = {
  pointPct: 0.25, condoAddPct: 0.19, unitsAddPct: 0.16, manufacturedAddPct: 0.13, cashReturnPct: 4, investReturnPct: 6, prepayReturnPct: 5, riskHaircutPct: 1, returnTaxPct: 30, earlyRefiPct: 8,
  rentIncreasePct: 3, rentersInsurance: 250, extraUtilities: 150, quickMiPct: 0.5, rentShareForHomePct: 25,
  fedTaxPct: 24, fedTaxInvestorPct: 32, payTaxPct: 24, dtiPct: 45,
  cushionPct: 10, upkeepMonthly: 500,
  vacancyPct: 5, managementPct: 8, repairsPct: 6, capitalPct: 5, rentalUtilities: 150, reserveMonths: 6, landPct: 40,
  roofCost: 20000, roofYears: 20, hvacCost: 15000, hvacYears: 15, waterHeaterCost: 2500, waterHeaterYears: 10,
  vaUpkeepPerSqft: 0.14, mileage2025: 0.33, mileage2024: 0.30,
  depositDays: 3, disclosureDays: 7, contingencyDays: 17, signingDays: 2, lockDays: 45,
};
window.loanSoon = (kinds, short) => {
  const off = kinds.filter(k => window.REGION.loansOffered[k] === false).map(k => k.toUpperCase());
  if (!off.length) return '';
  return short ? 'Not offered through Porchlight yet.' : `Porchlight does not offer ${off.join(' or ')} loans today. We expect to add them. You can still learn about them and compare them here, and other lenders offer them now.`;
};
window.showSoon = () => document.querySelectorAll('[data-soon]').forEach(el => { const t = window.loanSoon(el.dataset.soon.split(' '), 'short' in el.dataset); el.textContent = t; el.hidden = !t; });
window.setLoans = l => { for (const k in window.REGION.loansOffered) if (l && typeof l[k] === 'boolean') window.REGION.loansOffered[k] = l[k]; };
document.addEventListener('DOMContentLoaded', window.showSoon);
window.applySettings = s => {
  const merge = (to, from) => { for (const k in from || {}) {
    if (typeof to[k] === 'number' && Number.isFinite(from[k])) to[k] = from[k];
    if (typeof to[k] === 'string' && typeof from[k] === 'string') to[k] = from[k].replace(/[<>&"]/g, '');
  } };
  const R = window.REGION, P = window.PRICING;
  merge(P, s.pricing); merge(R, s.state); merge(window.ASSUME, s.assume); merge(window.GROWTH, s.assume);
  if (window.CHECKS) for (const k in s.checks || {}) if (window.CHECKS[k] && /^\d{4}-\d\d-\d\d$/.test(s.checks[k])) window.CHECKS[k][1] = s.checks[k];
  P.creditBands.forEach(b => merge(b, (s.bands || {})[b.id]));
  R.counties.forEach(c => merge(c, (s.counties || {})[c.id]));
  R.listingFeeds.forEach(f => { const v = (s.feeds || {})[f.id]; if (typeof v === 'boolean') f.live = v; });
  window.setLoans(s.loans);
  R.cities.forEach(c => { const t = (s.cities || {})[c.name];
    if (Array.isArray(t) && t.length && t.every(x => Number.isFinite(x.rate))) c.tiers = t.map(x => [x.upTo ?? Infinity, x.rate]); });
};
window.fillAssume = () => {
  const v = k => window.ASSUME[k] ?? window.GROWTH[k] ?? window.REGION[k];
  document.querySelectorAll('[data-assume]').forEach(e => { e.value = v(e.dataset.assume); });
  document.querySelectorAll('[data-fig]').forEach(e => { e.textContent = v(e.dataset.fig); });
};
try { const s = JSON.parse(window.name || '{}').plSettings; if (s) window.applySettings(s); } catch (e) {}
window.fillAssume();
