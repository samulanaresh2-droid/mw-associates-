
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById('enquiryForm');
const status = document.getElementById('formStatus');

if (form && status) {
  form.addEventListener('submit', function(event) {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const enquiry = `MW HEALTHCARE SERVICES 
International Patient Coordination
Hyderabad, India

Name: ${data.get('fullName')}
Country: ${data.get('country')}
Email: ${data.get('email')}
Enquiry Type: ${data.get('enquiryType')}

Message:
${data.get('message')}

Regards,
MW HEALTHCARE SERVICES`;

    status.replaceChildren();

    const heading = document.createElement('h3');
    heading.textContent = 'Your enquiry message is ready!';
    status.appendChild(heading);

    const preview = document.createElement('pre');
    preview.textContent = enquiry;
    preview.style.whiteSpace = 'pre-wrap';
    preview.style.overflowWrap = 'anywhere';
    status.appendChild(preview);

    const copyButton = document.createElement('button');
    copyButton.type = 'button';
    copyButton.textContent = 'Copy Message';
    copyButton.className = 'button button-dark';

    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(enquiry);
        copyButton.textContent = 'Copied Successfully!';
      } catch (error) {
        const area = document.createElement('textarea');
        area.value = enquiry;
        status.appendChild(area);
        area.select();
        const copied = document.execCommand('copy');
        area.remove();
        copyButton.textContent = copied
          ? 'Copied Successfully!'
          : 'Please copy manually';
      }
    });

    status.appendChild(copyButton);

    const whatsappButton = document.createElement('a');
    whatsappButton.className = 'button button-gold';
    whatsappButton.textContent = 'Send via WhatsApp';
    whatsappButton.href =
      'https://wa.me/919640948668?text=' +
      encodeURIComponent(enquiry);
    whatsappButton.target = '_blank';
    whatsappButton.rel = 'noopener noreferrer';
    whatsappButton.style.display = 'inline-block';
    whatsappButton.style.margin = '10px';

    status.appendChild(whatsappButton);

    status.scrollIntoView({ behavior: 'smooth' });
  });
}
