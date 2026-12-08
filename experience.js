(() => {
  'use strict';
  const hindi = document.documentElement.lang.startsWith('hi');
  const copy = (english, translation) => hindi ? translation : english;
  const find = selector => document.querySelector(selector);
  const form = find('#quick-form');

  if (form) {
    const bill = find('#quick-bill');
    const slider = find('#bill-slider');
    const result = find('#quick-results');
    const preview = find('.estimate-idle');
    const advanced = find('.advanced-calculator');
    const pin = find('#quick-pin');
    // Give household bills most of the track while retaining higher manual amounts.
    const stops = [[0, 207], [250, 2000], [550, 5000], [800, 15000], [1000, 100000]];
    let submitted = false;

    function interpolate(value, from, to) {
      const upper = stops.findIndex(point => point[from] >= value);
      if (upper === 0) return stops[0][to];
      if (upper < 0) return stops[stops.length - 1][to];
      const low = stops[upper - 1];
      const high = stops[upper];
      return low[to] + (value - low[from]) / (high[from] - low[from]) * (high[to] - low[to]);
    }

    function syncTrack() {
      slider.value = Math.round(interpolate(Number(bill.value), 1, 0));
      slider.style.setProperty('--fill', (Number(slider.value) / 10) + '%');
      slider.setAttribute('aria-valuetext', '₹' + Number(bill.value).toLocaleString('en-IN'));
    }

    function render() {
      const valid = submitted && form.checkValidity();
      result.hidden = !valid;
      preview.hidden = valid;
      advanced.hidden = !valid;
      if (!valid) return;
      const config = window.SOLAR_CONFIG;
      const units = Math.floor((Number(bill.value) - 200) / 7);
      const suggested = Math.max(0.5, Math.ceil(units * 12 / config.generationPerKwYear * 2) / 2);
      find('#usage-mode').value = 'bill';
      find('#bill').value = bill.value;
      find('#fixed').value = 200;
      find('#tariff').value = 7;
      find('#sector').value = 'residential';
      find('#sizing').value = 'auto';
      find('#roof').value = Math.ceil(suggested * config.areaPerKw);
      find('#shade').value = 1;
      find('#usage-mode').dispatchEvent(new Event('change', { bubbles: true }));
      find('#roof-result').textContent += copy(' · verify at survey', ' · सर्वे में पुष्टि करें');
    }
    slider.addEventListener('input', () => {
      const raw = interpolate(Number(slider.value), 0, 1);
      bill.value = Math.max(207, Math.min(100000, Math.round(raw / 10) * 10));
      if (Number(slider.value) === 0) bill.value = 207;
      syncTrack();
      render();
    });
    bill.addEventListener('input', () => { syncTrack(); render(); });
    pin.addEventListener('input', render);
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      submitted = true;
      render();
      if (matchMedia('(max-width: 760px)').matches) {
        result.focus({ preventScroll: true });
        result.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    });
    syncTrack();
  }

  const search = find('.district-search input');
  if (search) {
    const names = [...document.querySelectorAll('.districts .city-grid span')];
    search.addEventListener('input', () => {
      const query = search.value.trim().toLocaleLowerCase();
      for (const name of names) {
        name.hidden = !(name.textContent + ' ' + name.dataset.english).toLocaleLowerCase().includes(query);
      }
      find('.empty-district').hidden = names.some(name => !name.hidden);
    });
  }
  // Only display social profiles once the business supplies its account URLs.
  const social = find('.utility-right');
  for (const [key, label] of [['instagram','Instagram'],['facebook','Facebook']]) {
    const value = window.SOLAR_CONFIG[key];
    if (!social || !value) continue;
    try {
      const link = new URL(value);
      if (link.protocol !== 'https:') continue;
      const anchor = document.createElement('a');
      anchor.className = 'profile-link';
      anchor.href = link.href;
      anchor.setAttribute('aria-label', label);
      const icon = document.createElement('i');
      icon.className = 'bi bi-' + key;
      icon.setAttribute('aria-hidden','true');
      anchor.append(icon);
      social.prepend(anchor);
    } catch { /* An incomplete profile URL stays unpublished. */ }
  }
})();
// Show the farm illustration when an enquiry begins in the agricultural scheme guide.
document.querySelectorAll('[data-action="lead"],[data-action="subsidy"]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const illustration = document.querySelector('#lead-dialog .lead-illustration');
    if (!illustration) return;
    const farm = trigger.closest('#kusum') || /kusum|agricultural|pump/.test(location.pathname);
    illustration.src = farm ? 'assets/kusum-irrigation.jpg' : 'assets/surya-ghar-poster.webp';
  });
});
