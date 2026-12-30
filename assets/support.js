document.addEventListener("click", function (event) {
  var dialog = document.querySelector("[data-support-dialog]");
  if (!dialog) return;
  if (event.target.closest("[data-support-open]")) {
    dialog.showModal();
  } else if (event.target.closest("[data-support-close]")) {
    dialog.close();
  } else if (event.target === dialog) {
    dialog.close();
  }
});
