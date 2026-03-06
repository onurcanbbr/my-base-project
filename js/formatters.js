export function formatNumber(n) { return new Intl.NumberFormat().format(n); }
export function formatCurrency(a) { return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(a); }
export function formatDate(ts) { return new Date(ts * 1000).toLocaleDateString(); }
export function timeAgo(ts) { var d = Date.now()/1000 - ts; if (d < 60) return Math.floor(d) + "s ago"; if (d < 3600) return Math.floor(d/60) + "m ago"; return Math.floor(d/3600) + "h ago"; }
