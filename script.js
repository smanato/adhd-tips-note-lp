document.querySelectorAll("[data-cta]").forEach((link) => {
  link.addEventListener("click", () => {
    sessionStorage.setItem("adhdTipsNoteClicked", "true");
  });
});
