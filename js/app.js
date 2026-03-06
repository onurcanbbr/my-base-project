import { APP_NAME, VERSION } from "./constants.js";
console.log(APP_NAME + " v" + VERSION);
document.addEventListener("DOMContentLoaded", function() {
  document.getElementById("app").innerHTML = "<p>Loading...</p>";
});
