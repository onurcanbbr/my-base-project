export class AppError extends Error {
  constructor(m, c) { super(m); this.code = c; }
}
export class WalletError extends AppError {
  constructor(m) { super(m, "WALLET"); }
}
export class NetworkError extends AppError {
  constructor(m) { super(m, "NETWORK"); }
}
