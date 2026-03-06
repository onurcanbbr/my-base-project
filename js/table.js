export class DataTable {
  constructor(cols) { this.cols = cols; this.data = []; }
  setData(d) { this.data = d; }
  render() { var c = this.cols; return "<table class=data-table><thead><tr>" + c.map(function(x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>" + this.data.map(function(r) { return "<tr>" + c.map(function(x) { return "<td>" + (r[x]||"") + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
}
