export class Pagination {
  constructor(total, pp) { this.total = total; this.pp = pp || 20; this.page = 1; }
  pages() { return Math.ceil(this.total / this.pp); }
  next() { if (this.page < this.pages()) this.page++; }
  prev() { if (this.page > 1) this.page--; }
  slice(items) { var s = (this.page - 1) * this.pp; return items.slice(s, s + this.pp); }
}
