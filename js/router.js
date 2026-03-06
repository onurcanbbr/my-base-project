export class Router {
  constructor() { this.routes = {}; }
  add(path, fn) { this.routes[path] = fn; }
  navigate(path) { if (this.routes[path]) this.routes[path](); history.pushState({}, "", path); }
  init() { var self = this; window.addEventListener("popstate", function() { var p = location.pathname; if (self.routes[p]) self.routes[p](); }); }
}
