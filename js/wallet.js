export class WalletManager {
  constructor() { this.account = null; }
  async connect() { var accs = await window.ethereum.request({ method: "eth_requestAccounts" }); this.account = accs[0]; return this.account; }
  disconnect() { this.account = null; }
  isConnected() { return this.account !== null; }
  getAccount() { return this.account; }
}
