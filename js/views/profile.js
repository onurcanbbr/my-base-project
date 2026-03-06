export function renderProfile(el, acc) {
  el.innerHTML = "<div><h2>Profile</h2><div class=card><h3>" + (acc||"Not Connected") + "</h3></div></div>";
}
