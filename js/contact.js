document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');

  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    event.stopPropagation();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const mobile = document.getElementById('mobile');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    const fields = [name, email, mobile, subject, message];
    fields.forEach((field) => {
      if (field.value.trim() === '') {
        field.classList.add('is-invalid');
      } else {
        field.classList.remove('is-invalid');
      }
    });

    const mobileValue = mobile.value.trim();
    const mobileValid = /^\d{10}$/.test(mobileValue);

    if (!mobileValid) {
      mobile.classList.add('is-invalid');
    }

    if (!form.checkValidity() || !mobileValid) {
      form.classList.add('was-validated');
      if (alertBox) {
        alertBox.className = 'alert alert-danger';
        alertBox.textContent = 'Please fill all fields correctly. Mobile number must be exactly 10 digits.';
      }
      return;
    }

    form.classList.add('was-validated');

    if (alertBox) {
      alertBox.className = 'alert alert-success';
      alertBox.textContent = 'Your message has been sent successfully.';
    }

    form.reset();
    fields.forEach((field) => field.classList.remove('is-invalid'));
    form.classList.remove('was-validated');
  });
});
