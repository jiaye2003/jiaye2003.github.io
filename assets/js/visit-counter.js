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

  var value = counter.querySelector('#busuanzi_site_pv');
  var label = counter.querySelector('#busuanzi_container_site_pv');
  if (!value || !label) return;

  var observer = new MutationObserver(function () {
    if (/^\d+$/.test(value.textContent.trim())) {
      label.style.display = 'inline';
      observer.disconnect();
    }
  });
  observer.observe(value, { childList: true, characterData: true, subtree: true });

  var script = document.createElement('script');
  script.id = 'busuanzi-script';
  script.src = 'https://cdn.busuanzi.cc/busuanzi/3.6.9/busuanzi.min.js';
  script.async = true;
  script.onerror = function () { observer.disconnect(); };
  document.head.appendChild(script);
}());
