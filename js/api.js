export class BaseAPI {
  constructor(url) { this.url = url; }
  async rpc(method, params) {
    var r = await fetch(this.url, { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({jsonrpc:"2.0",method:method,params:params||[],id:1}) });
    return (await r.json()).result;
  }
  async getBalance(addr) { return this.rpc("eth_getBalance", [addr, "latest"]); }
  async getBlockNumber() { return parseInt(await this.rpc("eth_blockNumber"), 16); }
}
