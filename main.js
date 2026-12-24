const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Rotate a short skill label in the hero. Respect reduced-motion preferences.
const typed = document.getElementById('typed');
const words = ['HTML5', 'CSS3', 'Bootstrap', 'Responsive Design', 'On-Page SEO', 'Backlink Building'];
if (typed && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let i = 0;
  window.setInterval(() => { typed.textContent = words[++i % words.length]; }, 1900);
}

// Close the mobile navigation after a section is selected.
document.querySelectorAll('#menu .nav-link').forEach(link => link.addEventListener('click', () => {
  const menu = document.getElementById('menu');
  if (menu && menu.classList.contains('show') && window.bootstrap) {
    window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
}));

// Prepare a prefilled email using the visitor's default mail app.
const form = document.getElementById('form');
const status = document.getElementById('status');
if (form && status) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get('subject') || 'Portfolio enquiry');
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
    );
    status.textContent = 'Opening your email app with the message prepared…';
    window.location.href = `mailto:abarnaanu15@gmail.com?subject=${subject}&body=${body}`;
  });
}
