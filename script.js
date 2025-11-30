// script.js - small interactive helpers

document.addEventListener('DOMContentLoaded', function () {
  const emailText = document.getElementById('emailText');
  const emailBtn = document.getElementById('emailBtn');

  // Copy email to clipboard
  emailBtn.addEventListener('click', async () => {
    const email = emailText.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      emailBtn.textContent = 'Email copied';
      setTimeout(() => emailBtn.textContent = 'Copy email', 2000);
    } catch (err) {
      // fallback: open mail client
      window.location.href = `mailto:${email}`;
    }
  });
});
