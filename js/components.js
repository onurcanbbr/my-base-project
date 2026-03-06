export function createCard(title, content) {
  var d = document.createElement("div"); d.className = "card";
  d.innerHTML = "<h3>" + title + "</h3><p>" + content + "</p>"; return d;
}
export function createButton(text, fn) {
  var b = document.createElement("button"); b.className = "btn";
  b.textContent = text; b.onclick = fn; return b;
}
