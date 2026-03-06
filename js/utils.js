export function formatAddress(a) { return a.slice(0,6) + "..." + a.slice(-4); }
export function formatEther(w) { return (Number(w) / 1e18).toFixed(4); }
export function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
export function debounce(fn, d) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), d); }; }
