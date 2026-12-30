document.addEventListener("DOMContentLoaded", function () {
  var button = document.createElement("button");
  button.type = "button";
  button.className = "back-to-top";
  button.setAttribute("aria-label", "Back to top");
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13 20V7.83l5.59 5.58L20 12l-8-8-8 8 1.41 1.41L11 7.83V20z"/></svg><span>Back to top</span>';
  document.body.appendChild(button);

  function update() {
    button.classList.toggle("is-visible", window.scrollY > 300);
  }
  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", update, { passive: true });
  update();
});
