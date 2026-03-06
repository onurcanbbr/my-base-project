export class EventEmitter {
  constructor() { this.listeners = {}; }
  on(e, fn) { (this.listeners[e] = this.listeners[e] || []).push(fn); }
  off(e, fn) { this.listeners[e] = (this.listeners[e] || []).filter(function(f) { return f !== fn; }); }
  emit(e) { var args = Array.from(arguments).slice(1); (this.listeners[e] || []).forEach(function(fn) { fn.apply(null, args); }); }
}
