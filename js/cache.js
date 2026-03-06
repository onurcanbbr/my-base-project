export class Cache {
  constructor(ttl) { this.store = new Map(); this.ttl = ttl || 300000; }
  set(k, v) { this.store.set(k, { v: v, t: Date.now() }); }
  get(k) { var e = this.store.get(k); if (!e) return null; if (Date.now() - e.t > this.ttl) { this.store.delete(k); return null; } return e.v; }
  clear() { this.store.clear(); }
}
