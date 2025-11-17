// TextFX Studio shared script
// Currently only powers the Playground page.

(function () {
  const textInput = document.getElementById('pg-text-input');
  const moodSelect = document.getElementById('pg-mood-select');
  const sizeSelect = document.getElementById('pg-size-select');
  const alignSelect = document.getElementById('pg-align-select');
  const resetBtn = document.getElementById('pg-reset-btn');
  const output = document.getElementById('pg-output');

  // If these elements do not exist, we are not on the Playground page.
  if (!textInput || !output || !moodSelect || !sizeSelect || !alignSelect || !resetBtn) {
    return;
  }

  const defaultText = 'Type something meaningful here...';

  const MOOD_CLASSES = ['pg-mood-neutral', 'pg-mood-friendly', 'pg-mood-bold', 'pg-mood-whisper', 'pg-mood-tech'];
  const SIZE_CLASSES = ['pg-size-small', 'pg-size-medium', 'pg-size-large'];
  const ALIGN_CLASSES = ['pg-align-left', 'pg-align-center', 'pg-align-right'];

  function setMood(mood) {
    output.classList.remove(...MOOD_CLASSES);
    output.classList.add(`pg-mood-${mood}`);
  }

  function setSize(size) {
    output.classList.remove(...SIZE_CLASSES);
    output.classList.add(`pg-size-${size}`);
  }

  function setAlign(align) {
    output.classList.remove(...ALIGN_CLASSES);
    output.classList.add(`pg-align-${align}`);
  }

  function updateText() {
    const value = textInput.value.trim();
    output.textContent = value.length ? value : defaultText;
  }

  function resetPlayground() {
    textInput.value = '';
    moodSelect.value = 'neutral';
    sizeSelect.value = 'medium';
    alignSelect.value = 'left';
    setMood('neutral');
    setSize('medium');
    setAlign('left');
    output.textContent = defaultText;
  }

  // Event wiring
  textInput.addEventListener('input', updateText);
  moodSelect.addEventListener('change', () => setMood(moodSelect.value));
  sizeSelect.addEventListener('change', () => setSize(sizeSelect.value));
  alignSelect.addEventListener('change', () => setAlign(alignSelect.value));
  resetBtn.addEventListener('click', resetPlayground);

  // Initial setup
  resetPlayground();
})();
