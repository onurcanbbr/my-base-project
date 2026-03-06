export function showTooltip(el, text) {
  var t = document.createElement("div"); t.className = "tooltip"; t.textContent = text;
  el.style.position = "relative"; el.appendChild(t);
  el.onmouseleave = function() { t.remove(); };
}
