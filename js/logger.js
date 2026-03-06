export class Logger {
  constructor(n) { this.n = n; }
  info(m) { console.log("[" + this.n + "] " + m); }
  warn(m) { console.warn("[" + this.n + "] " + m); }
  error(m) { console.error("[" + this.n + "] " + m); }
}
