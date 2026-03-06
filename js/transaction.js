export class TxBuilder {
  constructor() { this.tx = {}; }
  to(a) { this.tx.to = a; return this; }
  value(v) { this.tx.value = "0x" + BigInt(v).toString(16); return this; }
  data(d) { this.tx.data = d; return this; }
  async send() { return window.ethereum.request({ method: "eth_sendTransaction", params: [this.tx] }); }
}
