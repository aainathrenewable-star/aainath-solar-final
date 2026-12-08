(() => {
  const clock = document.querySelector('[data-countdown]');
  if (!clock) return;
  const end = Date.parse(clock.dataset.countdown);
  const expired = clock.nextElementSibling;
  function refresh() {
    const remaining = end - Date.now();
    if (remaining <= 0 || !Number.isFinite(remaining)) {
      clock.hidden = true;
      expired.hidden = false;
      const callback = clock.parentElement.querySelector('[data-subsidy-contact]');
      callback.textContent = document.documentElement.lang.startsWith('hi') ? 'वर्तमान पात्रता के बारे में पूछें' : 'Ask about current eligibility';
      return;
    }
    const minutes = Math.ceil(remaining / 60000);
    const values = {days: Math.floor(minutes / 1440), hours: Math.floor(minutes / 60) % 24, minutes: minutes % 60};
    for (const part of clock.querySelectorAll('[data-time]')) {
      part.textContent = String(values[part.dataset.time]).padStart(2, '0');
    }
    setTimeout(refresh, ((remaining - 1) % 60000) + 1);
  }
  refresh();
})();
