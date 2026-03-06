export class HttpClient {
  constructor(base) { this.base = base; }
  async get(p) { return (await fetch(this.base + p)).json(); }
  async post(p, body) { return (await fetch(this.base + p, { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(body) })).json(); }
}
