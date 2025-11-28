// scripts.js - email-match validation
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function(evt) {
    const email1 = document.getElementById('email').value.trim();
    const email2 = document.getElementById('emailConfirm').value.trim();

    if (email1 !== email2) {
      alert('Error: The two email addresses do not match. Please re-enter them.');
      evt.preventDefault(); // prevent "submission"
      return false;
    }
  });
});
