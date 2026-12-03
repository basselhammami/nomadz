// Menu overlay
const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
  } else {
    menu.classList.remove('is-open');
    setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 350);
  }
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.querySelectorAll('[data-menu-link]').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Live UTC clock in the hero
const clock = document.querySelector('[data-clock]');
function tick() {
  const t = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
  clock.textContent = `${t} UTC, somewhere`;
}
tick();
setInterval(tick, 30_000);

// Year in footer
document.querySelector('[data-year]').textContent = new Date().getFullYear();

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  io.observe(el);
});

// Contact form: no backend yet, so it opens the visitor's email app with the message filled in.
const form = document.querySelector('[data-form]');
const note = document.querySelector('[data-form-note]');
const CONTACT_EMAIL = 'hello@nomadz.example'; // TODO: replace with your real address

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('[required]').forEach((field) => {
    const valid = field.checkValidity();
    field.setAttribute('aria-invalid', String(!valid));
    if (!valid) ok = false;
  });
  if (!ok) {
    note.textContent = 'Please fill in your name, a valid email and a short message.';
    return;
  }
  const data = new FormData(form);
  const services = data.getAll('service').join(', ') || 'Not specified';
  const body = `${data.get('message')}\n\nServices: ${services}\n\n— ${data.get('name')} (${data.get('email')})`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('New project — ' + data.get('name'))}&body=${encodeURIComponent(body)}`;
  note.textContent = 'Opening your email app…';
});
