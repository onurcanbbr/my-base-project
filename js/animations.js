export function fadeIn(el) { el.style.opacity = 0; el.style.transition = "opacity 0.3s"; requestAnimationFrame(function() { el.style.opacity = 1; }); }
export function slideUp(el) { el.style.transform = "translateY(20px)"; el.style.opacity = 0; el.style.transition = "all 0.3s"; requestAnimationFrame(function() { el.style.transform = "translateY(0)"; el.style.opacity = 1; }); }
