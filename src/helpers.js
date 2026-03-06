export function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
export function truncate(s, n) { return s.length > n ? s.slice(0, n) + "..." : s; }
export function randId() { return Math.random().toString(36).slice(2, 9); }
