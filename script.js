const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

const newsletterForm = document.querySelector('.newsletter');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');

    if (emailInput && emailInput.value.trim()) {
      alert('Thanks for joining Velour Atelier. You will receive exclusive drops soon.');
      newsletterForm.reset();
    }
  });
}
