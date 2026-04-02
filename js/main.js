document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.getAttribute('data-page');
  const activeLink = document.querySelector(`.nav-link[data-link="${page}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
    activeLink.setAttribute('aria-current', 'page');
  }

  const year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const certModal = document.getElementById('certModal');
  if (certModal) {
    certModal.addEventListener('show.bs.modal', (event) => {
      const button = event.relatedTarget;
      const certName = button ? button.getAttribute('data-cert') : 'Certification';
      const certTarget = document.getElementById('certName');
      if (certTarget) {
        certTarget.textContent = certName;
      }
    });
  }
});
