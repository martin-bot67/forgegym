const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const menuOpenIcon = document.querySelector('.menu-icon-open');
const menuCloseIcon = document.querySelector('.menu-icon-close');
const mobileLinks = document.querySelectorAll('.mobile-link');
const contactForm = document.getElementById('contactForm');
const successPanel = document.querySelector('.form-success');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    menuOpenIcon.classList.toggle('hidden');
    menuCloseIcon.classList.toggle('hidden');
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuOpenIcon.classList.remove('hidden');
      menuCloseIcon.classList.add('hidden');
    });
  });
}

if (contactForm && successPanel) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name && email && message) {
      contactForm.classList.add('hidden');
      successPanel.classList.remove('hidden');
      contactForm.reset();

      setTimeout(() => {
        successPanel.classList.add('hidden');
        contactForm.classList.remove('hidden');
      }, 4000);
    }
  });
}
