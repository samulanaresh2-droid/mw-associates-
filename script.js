const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('enquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const subject = encodeURIComponent('MW Associates website enquiry: ' + data.get('enquiryType'));
  const body = encodeURIComponent(
    'Name: ' + data.get('fullName') + '\\n' +
    'Country: ' + data.get('country') + '\\n' +
    'Email: ' + data.get('email') + '\\n' +
    'Enquiry type: ' + data.get('enquiryType') + '\\n\\n' +
    'Message:\\n' + data.get('message')
  );

  // Replace this address with MW Associates' verified business email before publishing.
  const businessEmail = 'ADD_OFFICIAL_EMAIL_HERE';
  const status = document.getElementById('formStatus');

  if (businessEmail === 'ADD_OFFICIAL_EMAIL_HERE') {
    status.textContent = 'Preview test: your details passed form validation. Add the official business email in script.js before publishing to enable email submission.';
    return;
  }

  window.location.href = 'mailto:' + businessEmail + '?subject=' + subject + '&body=' + body;
});