export class Queue {
  constructor(c) { this.c = c || 3; this.r = 0; this.q = []; }
  add(task) { var self = this; return new Promise(function(res, rej) { self.q.push({ task: task, res: res, rej: rej }); self.run(); }); }
  async run() { while (this.r < this.c && this.q.length) { var j = this.q.shift(); this.r++; try { j.res(await j.task()); } catch(e) { j.rej(e); } finally { this.r--; this.run(); } } }
}
