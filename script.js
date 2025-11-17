// Improved email validation + live hint + disabled button while "sending"
(function () {
  const form = document.getElementById('contactForm');
  const emailInput = document.getElementById('email');
  const messageEl = document.getElementById('message');
  const sendBtn = document.getElementById('sendBtn');

  // Basic RFC-like regex — sufficient for front-end validation
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function showMessage(text, ok = false) {
    messageEl.textContent = text;
    messageEl.style.color = ok ? 'green' : 'crimson';
  }

  function isValidEmail(value) {
    return EMAIL_RE.test(String(value).trim());
  }

  // Live hint while typing
  emailInput.addEventListener('input', () => {
    const v = emailInput.value;
    if (v.length === 0) {
      showMessage('');
      emailInput.setAttribute('aria-invalid', 'false');
      return;
    }
    if (!isValidEmail(v)) {
      showMessage('Use format name@example.com');
      emailInput.setAttribute('aria-invalid', 'true');
    } else {
      showMessage('Great! Email looks valid.', true);
      emailInput.setAttribute('aria-invalid', 'false');
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = emailInput.value.trim();

    if (!isValidEmail(email)) {
      showMessage('Please enter a valid email like name@example.com');
      emailInput.focus();
      emailInput.setAttribute('aria-invalid', 'true');
      return;
    }

    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending...';

    // Simulated network call (will be replaced by fetch later)
    setTimeout(() => {
      showMessage('Thanks! I will contact you via the provided email.', true);
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send';
      form.reset();
      emailInput.setAttribute('aria-invalid', 'false');
    }, 900);
  });
})();
