window.PLCalc = (() => {
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pmt = (loan, ratePct, years = 30) => {
    if (loan <= 0) return 0;
    const r = ratePct / 1200, n = years * 12;
    return r ? loan * r / (1 - Math.pow(1 + r, -n)) : loan / n;
  };
  const balance = (loan, ratePct, years, m) => {
    const r = ratePct / 1200, n = years * 12;
    if (!r) return loan * (1 - m / n);
    return loan * (Math.pow(1 + r, n) - Math.pow(1 + r, m)) / (Math.pow(1 + r, n) - 1);
  };
  const PROGRAMS = {
    conventional: {label: 'Conventional', minDown: 3, minDownHighBalance: 5, maxDti: 45, mi: 'pmi'},
    fha: {label: 'FHA', minDown: 3.5, maxDti: 50, mi: 'fha', upfront: 1.75},
    va: {label: 'VA (eligible veterans and service members)', minDown: 0, maxDti: 50, mi: 'va'},
    jumbo: {label: 'Jumbo', minDown: 20, maxDti: 43, mi: 'none'},
  };
  const fhaAnnual = (base, ltv) => base > 726200 ? (ltv > 0.95 ? 0.75 : 0.70) : (ltv > 0.95 ? 0.55 : 0.50);
  const vaFee = downPct => downPct >= 10 ? 1.25 : downPct >= 5 ? 1.5 : 2.15;
  function apr(amountFinanced, loan, ratePct, years = 30, miMonthly = 0, miMonths = 0) {
    if (amountFinanced <= 0 || loan <= 0) return ratePct;
    const n = years * 12, pi = pmt(loan, ratePct, years), k = Math.min(n, Math.max(0, miMonths));
    const pv = r => { const a = m => r ? (1 - Math.pow(1 + r, -m)) / r : m; return pi * a(n) + miMonthly * a(k); };
    let lo = 0, hi = 0.05;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (pv(m) > amountFinanced) lo = m; else hi = m; }
    return (lo + hi) / 2 * 1200;
  }
  function monthsToBalance(loan, ratePct, years, target) {
    if (loan <= target) return 0;
    const r = ratePct / 1200, n = years * 12;
    if (!r) return Math.ceil((1 - target / loan) * n);
    const g = Math.pow(1 + r, n);
    return Math.min(n, Math.ceil(Math.log(g - target / loan * (g - 1)) / Math.log(1 + r)));
  }
  function monthsToTarget(loan, ratePct, years, target, extra = 0) {
    const r = ratePct / 1200, pay = pmt(loan, ratePct, years) + Math.max(0, extra);
    let bal = loan, m = 0;
    while (bal > target + 0.005 && m < years * 12) { bal -= Math.min(bal, pay - bal * r); m++; }
    return m;
  }
  const miDeductShare = agi => Math.max(0, 1 - 0.1 * Math.ceil(Math.max(0, agi - 100000) / 1000));
  function lifetime(s, o) {
    const mo = p => Math.pow(1 + p / 100, 1 / 12), gH = mo(o.homePct), gC = mo(o.costPct);
    const gT = o.taxCapPct != null ? mo(Math.min(o.homePct, o.taxCapPct)) : gH;
    const r = s.rate / 1200;
    let bal = s.loan, value = s.price, tax = s.tax, costs = 1, defl = 1;
    const T = {interest: 0, principal: 0, mi: 0, tax: 0, ins: 0, hoa: 0, maint: 0, utils: 0, other: 0};
    let today = s.down + s.closing;
    for (let m = 1; m <= o.years * 12; m++) {
      const interest = bal * r, prin = bal > 0 ? Math.min(bal, s.pi - interest) : 0;
      const x = {interest, principal: prin, mi: m <= s.miMonths ? s.mi : 0, tax, ins: s.ins * costs, hoa: s.hoa * costs,
        maint: value * o.maintPct / 1200, utils: s.utils * costs, other: s.other * costs};
      let sum = 0;
      for (const k in x) { T[k] += x[k]; sum += x[k]; }
      bal = Math.max(0, bal - prin); if (bal < 0.01) bal = 0;
      value *= gH; tax *= gT; costs *= gC; defl *= gC; today += sum / defl;
    }
    const out = s.down + s.closing + Object.values(T).reduce((a, b) => a + b, 0);
    const sell = value * (o.sellPct || 0) / 100, keep = value - bal - sell;
    return {...T, down: s.down, closing: s.closing, out, today, value, bal, sell, keep, net: out - keep, netMonthly: (out - keep) / o.years / 12};
  }
  function costOfLessDown(a, b, months) {
    const kept = a.base - b.base; if (kept <= 0) return null;
    const pa = pmt(a.base, a.rate), pb = pmt(b.base, b.rate);
    const dBal = balance(a.base, a.rate, 30, months) - balance(b.base, b.rate, 30, months);
    const pv = i => { let v = 0, d = 1; for (let m = 1; m <= months; m++) { d /= 1 + i; v += d * (pa - pb + (m <= a.miMonths ? a.mi : 0)); } return v + d * dBal; };
    let lo = -0.01, hi = 0.5;
    if (pv(lo) < kept || pv(hi) > kept) return null;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (pv(m) > kept) lo = m; else hi = m; }
    return (lo + hi) / 2 * 1200;
  }
  const pmiRate = (ltv, band) => {
    if (ltv <= 0.8) return 0;
    const base = ltv > 0.95 ? 0.85 : ltv > 0.9 ? 0.6 : ltv > 0.85 ? 0.42 : 0.28;
    const mult = {excellent: 1, good: 1.3, fair: 1.8, building: 2.6}[band] || 1.3;
    return base * mult;
  };
  const insPct = R => R.dwellingSharePct / 100 * R.insurancePer300k / 300000 * 100;
  const rateFor = (program, bandId, P = window.PRICING) => {
    const b = P.creditBands.find(x => x.id === bandId) || P.creditBands[1];
    if (program === 'fha') return P.fha + b.fhaAdd;
    if (program === 'va') return P.va + b.fhaAdd;
    if (program === 'jumbo') return P.jumbo + b.add;
    return P.conventional + b.add + (window.HOME_ADD || 0);
  };
  function scenario(o) {
    const R = o.region || window.REGION;
    const price = o.price, prog = PROGRAMS[o.program];
    const down = clamp(o.down, 0, price);
    let base = price - down;
    let financedFee = 0;
    if (prog.mi === 'fha') financedFee = base * prog.upfront / 100;
    if (prog.mi === 'va') financedFee = base * vaFee(price ? down / price * 100 : 0) / 100;
    const loan = base + financedFee;
    const rate = o.rate != null ? o.rate : rateFor(o.program, o.band);
    const pi = pmt(loan, rate);
    const ltv = base / price;
    let mi = 0, miMonths = 0;
    if (prog.mi === 'pmi' && ltv > 0.8) { mi = base * pmiRate(ltv, o.band) / 100 / 12; miMonths = monthsToBalance(loan, rate, 30, price * 0.8); }
    if (prog.mi === 'fha') { mi = base * fhaAnnual(base, ltv) / 100 / 12; miMonths = ltv > 0.9 ? 360 : 132; }
    const taxPct = o.taxPct != null ? o.taxPct : R.propertyTaxPct;
    const tax = price * taxPct / 100 / 12;
    const ins = (o.insYear != null ? o.insYear : price * (o.insPct != null ? o.insPct : insPct(R)) / 100) / 12;
    const hoa = o.hoa || 0;
    const closing = price * (o.closingPct != null ? o.closingPct : R.closingCostPct) / 100;
    const maint = price * (o.maintPct != null ? o.maintPct : R.maintenancePct || 0) / 100 / 12;
    const utils = o.utilities != null ? o.utilities : R.utilitiesMonthly || 0;
    const other = o.otherMonthly || 0;
    const monthly = pi + mi + tax + ins + hoa, running = maint + utils + other;
    return {price, down, loan, base, rate, apr: apr(base, loan, rate, 30, mi, miMonths), ltv, ltvTotal: loan / price, pi, mi, miMonths, tax, ins, hoa, closing,
      monthly, maint, utils, other, running, owning: monthly + running, cash: down + closing, program: o.program};
  }
  const pickProgram = (choice, price, down, limit) => {
    if (choice !== 'auto') return choice;
    return price - down > limit ? 'jumbo' : 'conventional';
  };
  function maxPrice(o) {
    const R = o.region || window.REGION;
    const spare = Math.max(0, o.cash - (o.reserves || 0));
    const at = price => {
      const closing = price * (o.closingPct != null ? o.closingPct : R.closingCostPct) / 100;
      let down = Math.min(price, spare - closing);
      const prog0 = pickProgram(o.program, price, down, o.limit);
      const P0 = PROGRAMS[prog0], base = price - down;
      const highBalance = prog0 === 'conventional' && R.conformingBaseline && base > R.conformingBaseline;
      const minDown = price * (highBalance ? P0.minDownHighBalance : P0.minDown) / 100;
      if (down < minDown) return {ok: false, why: 'cash', price};
      if (prog0 === 'conventional' && o.limit && base > o.limit) return {ok: false, why: 'limit', price};
      if (prog0 === 'fha' && base > (o.fhaLimit || o.limit || Infinity)) return {ok: false, why: 'limit', price};
      const s = scenario({...o, price, down, program: prog0});
      if (o.budget && (o.budgetCountsRunning ? s.owning : s.monthly) > o.budget) return {ok: false, why: 'payment', price, s};
      if (o.dtiCap != null && s.monthly > o.dtiCap) return {ok: false, why: 'dti', price, s};
      return {ok: true, price, s};
    };
    let best = null, firstFail = null;
    for (let p = 50000; p <= 6000000; p += 5000) {
      const r = at(p);
      if (r.ok) { best = r; firstFail = null; } else if (best && !firstFail) firstFail = r;
      if (!r.ok && best && p > best.price + 400000) break;
    }
    if (!best) return {none: true, why: at(50000).why};
    return {...best.s, limitBy: firstFail ? firstFail.why : 'payment'};
  }
  function irr(flows) {
    const npv = r => flows.reduce((a, c, i) => a + c / Math.pow(1 + r, i), 0);
    let lo = -0.99, hi = 1;
    if (npv(lo) * npv(hi) > 0) return null;
    for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (npv(lo) * npv(m) <= 0) hi = m; else lo = m; }
    return (lo + hi) / 2;
  }

  const usd = n => { const r = Math.round(Math.abs(n)); return (n < 0 && r ? '-$' : '$') + r.toLocaleString('en-US'); };
  const usdK = n => Math.abs(n) >= 1e6 ? '$' + (n / 1e6).toFixed(2) + 'M' : '$' + Math.round(n / 1000) + 'k';
  const pct = (n, d = 1) => (n * 100).toFixed(d) + '%';

  return {clamp, insPct, pmt, balance, apr, monthsToBalance, monthsToTarget, miDeductShare, lifetime, costOfLessDown, fhaAnnual, vaFee, PROGRAMS, pmiRate, rateFor, scenario, pickProgram, maxPrice, irr, usd, usdK, pct};
})();
