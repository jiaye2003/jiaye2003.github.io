(function () {
  'use strict';

  var counter = document.querySelector('.page__footer-visits');
  if (!counter || document.getElementById('busuanzi-script')) return;

  var siteOrigin;
  try {
    siteOrigin = new URL(counter.dataset.siteUrl).origin;
  } catch (error) {
    return;
  }

  // Only the canonical site should send visits, not previews or local builds.
  if (window.location.origin !== siteOrigin) return;

  var script = document.createElement('script');
  script.id = 'busuanzi-script';
  script.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
  script.async = true;
  document.head.appendChild(script);
}());
