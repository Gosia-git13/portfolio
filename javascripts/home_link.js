// Make the site title in the header a link to the home page
document$.subscribe(function () {
  var title = document.querySelector(".md-header__title");
  var logo = document.querySelector(".md-header__button.md-logo");
  if (title && logo && !title.dataset.homeLink) {
    title.dataset.homeLink = "true";
    title.style.cursor = "pointer";
    title.addEventListener("click", function () {
      window.location.href = logo.href;
    });
  }
});
