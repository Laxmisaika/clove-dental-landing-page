document.addEventListener('DOMContentLoaded', function () {

  // ===== Smooth Scroll =====
  document.querySelectorAll('a[href="#appointment"]').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      document.getElementById('appointment')
        .scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ===== Form Submit =====
  const form = document.getElementById('appointment');

  if (!form) {
    console.error('Form not found');
    return;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value.trim();
    const phone = form.querySelector('input[type="tel"]').value.trim();
    const checkbox = form.querySelector('input[type="checkbox"]');

    if (name === '' || phone === '') {
      alert('Please enter your name and mobile number.');
      return;
    }

    if (!checkbox.checked) {
      alert('Please agree to the Terms & Privacy Policy.');
      return;
    }

    alert('✅ Your free consultation has been booked!');
    form.reset();
  });

});
