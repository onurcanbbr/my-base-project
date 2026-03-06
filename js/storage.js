export class Storage {
  constructor(p) { this.p = p || "base_"; }
  set(k, v) { localStorage.setItem(this.p + k, JSON.stringify(v)); }
  get(k) { var v = localStorage.getItem(this.p + k); return v ? JSON.parse(v) : null; }
  remove(k) { localStorage.removeItem(this.p + k); }
}
