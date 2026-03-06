export function isValidAddress(a) { return /^0x[a-fA-F0-9]{40}$/.test(a); }
export function isValidTxHash(h) { return /^0x[a-fA-F0-9]{64}$/.test(h); }
export function isValidAmount(a) { return !isNaN(a) && Number(a) > 0; }
