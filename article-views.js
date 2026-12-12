/* Set this to the public GoatCounter site code (not an API token). */
(() => {
  'use strict';
  const siteCode = '';
  const target = document.querySelector('[data-article-views]');
  if (!target || !/^[a-z0-9][a-z0-9-]*$/i.test(siteCode)) return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
  const canonical = document.querySelector('link[rel="canonical"]');
  const path = canonical ? new URL(canonical.href).pathname : location.pathname;
  const base = 'https://' + siteCode + '.goatcounter.com';
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.dataset.goatcounter = base + '/count';
  script.dataset.goatcounterSettings = JSON.stringify({path: path});
  document.head.append(script);
  fetch(base + '/counter/' + encodeURIComponent(path) + '.json', {credentials:'omit'})
    .then(response => { if (!response.ok) throw new Error('Counter unavailable'); return response.json(); })
    .then(data => {
      if (typeof data.count !== 'string' && typeof data.count !== 'number') return;
      const count = String(data.count);
      if (!/^[0-9][0-9,.\s]*$/.test(count)) return;
      const ns='http://www.w3.org/2000/svg';
      const eye=document.createElementNS(ns,'svg'); eye.setAttribute('viewBox','0 0 24 24');eye.setAttribute('aria-hidden','true');
      const shape=document.createElementNS(ns,'path');shape.setAttribute('d','M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z');eye.append(shape);
      const pupil=document.createElementNS(ns,'circle');pupil.setAttribute('cx','12');pupil.setAttribute('cy','12');pupil.setAttribute('r','3');eye.append(pupil);
      target.replaceChildren(eye,document.createTextNode(count+' views'));target.hidden=false;
    }).catch(() => {});
})();
