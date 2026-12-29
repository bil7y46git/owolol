window.PLPlace = (() => {
  const $ = id => document.getElementById(id), R = window.REGION;
  const send = m => { if (window.self !== window.top) try { parent.postMessage(m, '*'); } catch (e) {} };
  const stateTax = R.propertyTaxPct;
  const statewide = {id: '', name: R.name, limit: R.conformingBaseline, fha: R.fhaFloor, tax: stateTax, price: R.medianPrice, who: ''};
  let place = {county: '', city: ''}, render = () => {}, ids = {}, ex = null;
  const get = () => R.counties.find(c => c.id === place.county) || statewide;
  const city = () => R.cities.find(c => c.county === place.county && c.name === place.city) || null;
  const usd = n => '$' + Math.round(n).toLocaleString('en-US');

  const county = (id, label = 'County') => `<div class="f"><label for="${id}">${label}</label><select id="${id}"><option value="">California average</option>${R.counties.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</select><span class="hint" id="${id}Note"></span></div>`;
  const cityField = id => `<div class="f" id="${id}Box" hidden><label for="${id}">City</label><select id="${id}"></select></div>`;
  function sync() {
    const c = get(); R.propertyTaxPct = c.tax;
    if (ids.county) {
      $(ids.county).value = c.id;
      $(ids.county + 'Note').textContent = `${R.loanLimitYear} loan limit ${usd(c.limit)}, FHA ${usd(c.fha)}. Property tax about ${c.tax.toFixed(2)}% a year, before local parcel or Mello-Roos taxes.`
        + (!ex ? '' : c.price ? ` Median home price ${usd(c.price)}.` : ` No median price was published for this county, so examples use the California one, ${usd(R.medianPrice)}.`);
    }
    if (ids.city) {
      const list = R.cities.filter(x => x.county === c.id);
      if (list.length === 1 && list[0].includesCounty) place.city = list[0].name;
      $(ids.city + 'Box').hidden = !list.length || list[0].includesCounty;
      $(ids.city).innerHTML = '<option value="">Another city, no city transfer tax listed</option>' + list.map(x => `<option>${x.name}</option>`).join('');
      $(ids.city).value = place.city;
    }
    fit();
  }
  const same = id => $(id).value === ex.auto[id];
  function put(id, v) { const s = Math.max(+$(id).step || 1, v >= 100000 ? 1000 : v >= 10000 ? 100 : 1); $(id).value = Math.round(v / s) * s; ex.auto[id] = $(id).value; }
  function fit() {
    if (!ex || !ex.list.every(same)) return note();
    const here = get().price || R.medianPrice, to = ex.cap ? Math.min(here, ex.cap(get())) : here, f = ex.ratio ? here / R.medianPrice : Math.floor(to / 5000) * 5000 / ex.base;
    [...ex.list, ...(ex.scale || [])].forEach(id => { if (same(id)) put(id, ex.from[id] * f); });
    note();
  }
  function note() {
    if (!ex) return; const e = $(ex.list[0] + 'Ex'), c = get(); if (!e) return;
    e.hidden = !ex.list.every(same);
    e.textContent = ex.ratio ? `An example${c.id && c.price ? `, moved to fit prices in ${c.name} County` : ''}. Type the price of a home you like.`
      : ex.cap && ex.cap(c) < (c.price || R.medianPrice) ? 'An example near the loan limit here. Type the price of a home you like.'
      : `Starts near the median price in ${c.id && c.price ? c.name + ' County' : 'California'}, ${R.medianPriceAsOf}. Type the price of a home you like.`;
  }
  function examples(o) {
    const list = [].concat(o.price); ex = {...o, scale: [...(o.scale || [])], list, from: {}, auto: {}};
    [...list, ...(o.scale || [])].forEach(id => { ex.from[id] = +$(id).value; ex.auto[id] = $(id).value; });
    if (!ex.quiet) { const box = $(list[0]).closest('.f'); if (box) box.insertAdjacentHTML('beforeend', `<span class="hint" id="${list[0]}Ex"></span>`); }
    (o.rents || []).forEach(id => { ex.scale.push(id); ex.from[id] = +$(id).value; ex.auto[id] = $(id).value; $(id).closest('.f').insertAdjacentHTML('beforeend', '<span class="hint">An example that moves with the price, not a local rent. Type a real one.</span>'); });
    if (o.rent) { $(o.rent).value = Math.round(R.medianRent / 50) * 50; $(o.rent).closest('.f').insertAdjacentHTML('beforeend', `<span class="hint">Starts near the California median rent, ${usd(R.medianRent)} (Census, 2020 to 2024). Type yours.</span>`); }
    sync();
  }
  document.addEventListener('input', e => { if (ex && ex.list.includes(e.target.id)) note(); });
  function bind(cfg) { ids = cfg; render = cfg.render; sync(); }
  const limitFor = (units, one = get().limit) => units <= 1 ? one : (R.unitLimits[one] || R.unitLimitMultiples.map(x => Math.round(one * x / 50) * 50))[units - 2];
  function transfer(price) {
    const x = city(), base = x && x.includesCounty ? 0 : price * R.countyTransferPer1000 / 1000;
    let own = 0;
    if (x) {
      if (x.marginal) { let from = 0; for (const [to, r] of x.tiers) { own += Math.max(0, Math.min(price, to) - from) * r / 1000; from = to; } own = Math.min(own, x.cap || Infinity); }
      else own = price * x.tiers.find(([to]) => price <= to)[1] / 1000;
    }
    const buyer = x && x.payer === 'X' ? own / 2 : 0;
    return {county: base, city: own, cityName: x ? x.name : '', total: base + own, buyer, seller: base + own - buyer};
  }

  document.addEventListener('input', e => {
    if (e.target.id !== ids.county && e.target.id !== ids.city) return;
    if (e.target.id === ids.county) place = {county: e.target.value, city: ''}; else place = {...place, city: e.target.value};
    sync(); send({save: place, tool: 'place'});
  }, true);
  addEventListener('message', e => {
    const p = e.data && e.data.shared && e.data.shared.place;
    if (!p || (p.county === place.county && p.city === place.city)) return;
    place = {county: p.county || '', city: p.city || ''}; sync(); render();
  });
  return {get, city, county, cityField, bind, examples, transfer, limitFor};
})();
