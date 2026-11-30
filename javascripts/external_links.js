// Open all external links (GitHub, LinkedIn, live demos) in a new tab
document$.subscribe(function () {
  document.querySelectorAll("a[href^='http']").forEach(function (link) {
    if (link.hostname !== window.location.hostname) {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");
    }
  });
});
