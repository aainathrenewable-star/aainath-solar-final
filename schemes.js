(() => {
  const form = document.getElementById('subsidy-form');
  if (!form) return;
  const capacity = form.querySelector('#sub-kw');
  const presets = [...form.querySelectorAll('[data-kw]')];
  function updatePresets() {
    for (const button of presets) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.kw) === capacity.valueAsNumber));
    }
  }
  function setCapacity(value) {
    capacity.value = value;
    capacity.dispatchEvent(new Event('input', {bubbles: true}));
  }
  presets.forEach(button => button.addEventListener('click', () => setCapacity(button.dataset.kw)));
  capacity.addEventListener('input', updatePresets);
  const estimate = document.querySelector('.use-estimate');
  if (estimate) {
    estimate.addEventListener('click', event => {
      const size = Number(document.getElementById('result-size').textContent.replaceAll(',', ''));
      if (!Number.isFinite(size) || size <= 0 || !document.getElementById('savings-form').checkValidity()) {
        event.preventDefault();
        return;
      }
      form.querySelector('#sub-sector').value = document.querySelector('#sector').value;
      setCapacity(size);
    });
  }
  updatePresets();
})();
