export class State {
  constructor(init) { this.s = Object.assign({}, init || {}); this.subs = []; }
  get() { return Object.assign({}, this.s); }
  set(u) { this.s = Object.assign({}, this.s, u); this.subs.forEach(function(fn) { fn(this.s); }.bind(this)); }
  subscribe(fn) { this.subs.push(fn); }
}
