(function () {
  'use strict';

  /* ── Boot sequence ─────────────────────────────────────── */
  var boot = document.getElementById('boot');
  var log  = document.getElementById('boot-log');
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var bootLines = [
    'INIT     loading portfolio.json .. OK',
    'CHECK    validating skills[] ...... OK',
    'TEST     running projects suite ... OK',
    'ASSERT   certs & education ........ OK',
    'DEPLOY   mounting page ............ OK'
  ];

  function skipBoot() {
    boot.classList.add('hidden');
    setTimeout(function () { boot.style.display = 'none'; }, 500);
    markStagesDone();
  }

  if (prefersReduced || sessionStorage.getItem('booted')) {
    skipBoot();
  } else {
    sessionStorage.setItem('booted', '1');
    var i = 0;
    function addLine() {
      if (i >= bootLines.length) { setTimeout(skipBoot, 350); return; }
      var div = document.createElement('div');
      div.className   = 'line';
      div.textContent = bootLines[i];
      log.appendChild(div);
      i++;
      setTimeout(addLine, 260);
    }
    setTimeout(addLine, 200);
  }

  /* ── Nav stage dots ─────────────────────────────────────── */
  function markStagesDone() {
    document.querySelectorAll('.stage').forEach(function (s, idx) {
      setTimeout(function () { s.classList.add('done'); }, idx * 120);
    });
  }

  if (!prefersReduced && !sessionStorage.getItem('boot-marked')) {
    setTimeout(markStagesDone, 1300);
  } else {
    markStagesDone();
  }

  /* ── Active section highlighting ────────────────────────── */
  var sectionIds = ['skills', 'projects', 'certifications', 'education', 'connect'];
  var sections   = sectionIds.map(function (id) { return document.getElementById(id); });
  var stages     = document.querySelectorAll('.stage');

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
