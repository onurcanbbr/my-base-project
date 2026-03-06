var L = {
  en: { connect: "Connect Wallet", balance: "Balance", send: "Send", settings: "Settings" },
  tr: { connect: "Cuzdan Bagla", balance: "Bakiye", send: "Gonder", settings: "Ayarlar" }
};
export class I18n {
  constructor(l) { this.l = l || "en"; }
  t(k) { return (L[this.l] && L[this.l][k]) || k; }
  setLang(l) { this.l = l; }
}
