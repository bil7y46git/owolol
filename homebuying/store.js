window.PLStore = (() => {
  const memory = {name: 'memory', load: async () => null, save: async () => {}, clear: async () => {}};
  let adapter = memory, data = {}, timer = 0;
  const subs = new Set();
  const tell = () => subs.forEach(f => f(data));
  const persist = () => { clearTimeout(timer); timer = setTimeout(() => adapter.save(data).catch(() => {}), 600); };
  return {
    all: () => data,
    get: tool => data[tool],
    set(tool, values) {
      const next = {...data[tool], ...values};
      if (JSON.stringify(next) === JSON.stringify(data[tool])) return;
      data = {...data, [tool]: next}; tell(); persist();
    },
    async clear() { data = {}; tell(); await adapter.clear(); },
    subscribe(f) { subs.add(f); return () => subs.delete(f); },
    async useAdapter(a) {
      adapter = a || memory;
      const saved = await adapter.load();
      if (saved) { data = {...saved, ...data}; tell(); persist(); }
    },
    savesAcrossVisits: () => adapter !== memory,
  };
})();
