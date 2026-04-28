// ========== HOME PAGE ANIMATION ==========
// When you scroll, the .reveal boxes fade in.

var revealElements = document.querySelectorAll(".reveal");

var observer = new IntersectionObserver(
  function (entries) {
    var i;
    for (i = 0; i < entries.length; i++) {
      var entry = entries[i];
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    }
  },
  { threshold: 0.2 },
);

var j;
for (j = 0; j < revealElements.length; j++) {
  observer.observe(revealElements[j]);
}
