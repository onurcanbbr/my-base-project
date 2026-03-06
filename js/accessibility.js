export function setAria(el, label) { el.setAttribute("aria-label", label); }
export function setRole(el, role) { el.setAttribute("role", role); }
export function announce(msg) { var el = document.createElement("div"); el.setAttribute("role", "alert"); el.textContent = msg; document.body.appendChild(el); setTimeout(function() { el.remove(); }, 1000); }
