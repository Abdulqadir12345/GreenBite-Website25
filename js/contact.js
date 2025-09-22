// Contact form submission handler
const formC = document.getElementById('contact-form');
formC?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();

  if (!name || !email || !msg) return;  // Ensure all fields are filled

  // Save form data in localStorage
  const feedback = { name, email, msg, timestamp: Date.now() };
  localStorage.setItem('gb_feedback', JSON.stringify(feedback));

  // Reset the form
  formC.reset();

  // Inform the user that feedback has been saved locally
  alert('Thanks! Your feedback is saved locally.');
});

// FAQ accordion functionality
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.faq-q');
  if (!btn) return;

  const id = btn.getAttribute('aria-controls');
  const panel = document.getElementById(id);
  const expanded = btn.getAttribute('aria-expanded') === 'true';

  // Toggle the expanded state of the FAQ answer
  btn.setAttribute('aria-expanded', String(!expanded));
  if (panel) panel.hidden = expanded;
});
