export class Loader {
  static show(el) { el.innerHTML = "<div class=loader><div class=spinner></div><p>Loading...</p></div>"; }
  static hide(el) { var l = el.querySelector(".loader"); if (l) l.remove(); }
}
