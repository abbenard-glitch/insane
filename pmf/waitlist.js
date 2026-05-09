/* Shared waitlist state — single source of truth via localStorage.
   Both landing variations and the signup form read/write the same keys.

   v2 adds a richer entries log so the founders' wall can render a tile
   per confirmed signup. We keep `count` as the canonical signal (so old
   readers don't break) and store the seeded fictional baseline as an
   array of entries the first time we see this browser. */
(function () {
  const KEY_COUNT   = 'insane.waitlist.count';
  const KEY_ENTRIES = 'insane.waitlist.entries.v1';
  const SEED        = 1247;
  const CAP_FOUNDING = 100;

  const SAMPLE_INITIALS = [
    'MA','LP','CR','DG','VS','TM','BL','RF','EI','NP',
    'JC','OR','AB','KZ','HM','GE','SS','XV','ZT','UD',
    'YN','QO','PL','WI','FX','II','OM','AA','DD','RR'
  ];

  function pad(n, w) { return String(n).padStart(w, '0'); }
  function rndInitials() { return SAMPLE_INITIALS[Math.floor(Math.random() * SAMPLE_INITIALS.length)]; }
  function fmtClock(ts) {
    const d = new Date(ts);
    return pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2);
  }

  function loadEntries() {
    try {
      const raw = localStorage.getItem(KEY_ENTRIES);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length) return arr;
      }
    } catch (_) {}
    // Seed: build a fictional history so the wall is populated on first view.
    const now = Date.now();
    const seeded = [];
    for (let i = 0; i < SEED; i++) {
      // Spread the seeded signups across the last 30 days for realism.
      const ageMs = Math.floor((SEED - i) / SEED * 30 * 24 * 60 * 60 * 1000) + Math.random() * 60000;
      seeded.push({ n: i + 1, i: rndInitials(), t: now - ageMs });
    }
    try { localStorage.setItem(KEY_ENTRIES, JSON.stringify(seeded)); } catch (_) {}
    return seeded;
  }

  function getEntries() { return loadEntries().slice(); }

  function getCount() {
    const v = parseInt(localStorage.getItem(KEY_COUNT) || '', 10);
    if (Number.isFinite(v) && v > 0) return v;
    const e = loadEntries();
    localStorage.setItem(KEY_COUNT, String(e.length));
    return e.length;
  }

  function pushEntry(initials) {
    const entries = loadEntries();
    const next = entries.length + 1;
    const entry = { n: next, i: (initials || rndInitials()).slice(0, 2).toUpperCase(), t: Date.now() };
    entries.push(entry);
    try {
      localStorage.setItem(KEY_ENTRIES, JSON.stringify(entries));
      localStorage.setItem(KEY_COUNT, String(next));
    } catch (_) {}
    window.dispatchEvent(new CustomEvent('insane:waitlist', { detail: { count: next, entry } }));
    return entry;
  }

  function increment(initials) { return pushEntry(initials).n; }

  // Slow ambient drift so the wall feels alive on long views.
  function startDrift() {
    setInterval(() => {
      if (Math.random() < 0.35) pushEntry();
    }, 8000);
  }

  window.InsaneWaitlist = {
    getCount, getEntries, increment, pushEntry, startDrift,
    fmtClock, CAP_FOUNDING
  };
})();
