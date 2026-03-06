export class Middleware {
  constructor() { this.stack = []; }
  use(fn) { this.stack.push(fn); }
  async run(ctx) { var i = 0; var stack = this.stack; var next = async function() { if (i < stack.length) await stack[i++](ctx, next); }; await next(); return ctx; }
}
