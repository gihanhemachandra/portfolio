(function () {
  'use strict';

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function markStagesDone() {
    document.querySelectorAll('.stage').forEach(function (s, idx) {
      if (prefersReduced) {
        s.classList.add('done');
      } else {
        setTimeout(function () { s.classList.add('done'); }, idx * 120);
      }
    });
  }

  markStagesDone();

  var sectionIds = ['skills', 'projects', 'certifications', 'education', 'connect'];
  var sections = sectionIds.map(function (id) { return document.getElementById(id); });
  var stages = document.querySelectorAll('.stage');

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var idx = sections.indexOf(entry.target);
        stages.forEach(function (s) { s.style.color = ''; });
        if (stages[idx]) stages[idx].style.color = 'var(--sage)';
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(function (s) { if (s) observer.observe(s); });
})();
