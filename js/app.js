(function(){
  'use strict';

  new WOW().init();

  // Dark mode toggle — explicit choice is saved; otherwise the system setting applies
  var root = document.documentElement;
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  // Language switch (home page only)
  var langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      root.lang = root.lang === 'zh-Hans' ? 'en' : 'zh-Hans';
      try { localStorage.setItem('lang', root.lang); } catch (e) {}
    });
  }

})();
