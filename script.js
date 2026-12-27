/* ==========================================================================
   MW Healthcare Services — Interactive Enhancements
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WHATSAPP_NUMBER = '919640948668';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const navBackdrop = document.getElementById('navBackdrop');

  const setMenuState = (open) => {
    if (!menuToggle || !mainNav) return;
    mainNav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (navBackdrop) navBackdrop.hidden = !open;
    document.body.classList.toggle('no-scroll', open);
  };

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.contains('open');
      setMenuState(!isOpen);
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', () => setMenuState(false));
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mainNav.classList.contains('open')) {
        setMenuState(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && mainNav.classList.contains('open')) {
        setMenuState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Header Scroll State & Back-to-Top Button
     ------------------------------------------------------------------------ */
  const backToTop = document.getElementById('backToTop');

  const handleScroll = () => {
    const y = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', y > 20);
    }
    if (backToTop) {
      backToTop.hidden = y < 520;
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Navigation Highlighting
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.main-nav a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      return document.getElementById(id);
    })
    .filter(Boolean);

  if (observedSections.length > 0 && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            if (link.classList.contains('nav-cta')) return;
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     6. Specialty & Partnership Form Prefill Links
     ------------------------------------------------------------------------ */
  const enquiryTypeSelect = document.getElementById('enquiryType');
  const messageTextarea = document.getElementById('message');

  document.querySelectorAll('[data-prefill-type]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const type = trigger.getAttribute('data-prefill-type');
      const topic = trigger.getAttribute('data-prefill-topic');

      if (enquiryTypeSelect && type) {
        enquiryTypeSelect.value = type;
      }
      if (messageTextarea && topic) {
        const prefix = `I would like to enquire about coordination for ${topic}. `;
        if (!messageTextarea.value.includes(topic)) {
          messageTextarea.value = prefix + messageTextarea.value.trim();
        }
        setTimeout(() => messageTextarea.focus({ preventScroll: true }), 450);
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Accessible Gallery Lightbox
     ------------------------------------------------------------------------ */
  const galleryItems = Array.from(document.querySelectorAll('#galleryGrid .gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  if (galleryItems.length > 0 && lightbox && lightboxImg && lightboxTitle && lightboxDesc && lightboxCounter) {
    const slides = galleryItems.map((item) => {
      const img = item.querySelector('img');
      const title = item.querySelector('h3');
      const desc = item.querySelector('p');
      return {
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') : '',
        title: title ? title.textContent : '',
        desc: desc ? desc.textContent : ''
      };
    });

    let currentIndex = 0;
    let lastFocused = null;

    const renderSlide = (index) => {
      currentIndex = (index + slides.length) % slides.length;
      const slide = slides[currentIndex];
      lightboxImg.src = slide.src;
      lightboxImg.alt = slide.alt;
      lightboxTitle.textContent = slide.title;
      lightboxDesc.textContent = slide.desc;
      lightboxCounter.textContent = `${currentIndex + 1} / ${slides.length}`;
    };

    const openLightbox = (index) => {
      lastFocused = document.activeElement;
      renderSlide(index);
      lightbox.hidden = false;
      document.body.classList.add('no-scroll');
      const closeBtn = lightbox.querySelector('.lightbox-close');
      if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      document.body.classList.remove('no-scroll');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => openLightbox(index));
      item.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox(index);
        }
      });
    });

    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => renderSlide(currentIndex - 1));
    }
    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => renderSlide(currentIndex + 1));
    }

    document.addEventListener('keydown', (event) => {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        renderSlide(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        renderSlide(currentIndex + 1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Accessible FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqTriggers = Array.from(document.querySelectorAll('.faq-trigger'));

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const targetPanel = panelId ? document.getElementById(panelId) : null;

      // Close other open panels for a tidy accordion experience
      faqTriggers.forEach((other) => {
        if (other === trigger) return;
        other.setAttribute('aria-expanded', 'false');
        const otherId = other.getAttribute('aria-controls');
        const otherPanel = otherId ? document.getElementById(otherId) : null;
        if (otherPanel) otherPanel.classList.remove('is-open');
      });

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (targetPanel) {
        targetPanel.classList.toggle('is-open', !isExpanded);
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. Enquiry Form Preview, Copy & WhatsApp Dispatch
     ------------------------------------------------------------------------ */
  const form = document.getElementById('enquiryForm');
  const formError = document.getElementById('formError');
  const formStatus = document.getElementById('formStatus');

  const showError = (msg) => {
    if (!formError) return;
    formError.textContent = msg;
    formError.hidden = false;
  };

  const clearError = () => {
    if (!formError) return;
    formError.textContent = '';
    formError.hidden = true;
  };

  if (form && formStatus) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearError();

      const data = new FormData(form);
      const fullName = String(data.get('fullName') || '').trim();
      const country = String(data.get('country') || '').trim();
      const email = String(data.get('email') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const enquiryType = String(data.get('enquiryType') || '').trim();
      const message = String(data.get('message') || '').trim();

      if (!fullName || !country || !email || !enquiryType || !message) {
        showError('Please complete all required fields marked with * before preparing your enquiry message.');
        if (!form.checkValidity()) form.reportValidity();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('Please enter a valid email address.');
        const emailField = document.getElementById('email');
        if (emailField) emailField.focus();
        return;
      }

      const lines = [
        'MW HEALTHCARE SERVICES',
        'International Patient Coordination · Hyderabad, India',
        '',
        `Name: ${fullName}`,
        `Country: ${country}`,
        `Email: ${email}`
      ];

      if (phone) {
        lines.push(`Phone / WhatsApp: ${phone}`);
      }

      lines.push(
        `Enquiry Type: ${enquiryType}`,
        '',
        'Message:',
        message,
        '',
        'Regards,',
        fullName
      );

      const enquiry = lines.join('\n');

      formStatus.replaceChildren();

      const heading = document.createElement('h3');
      heading.textContent = 'Your enquiry message is ready';
      formStatus.appendChild(heading);

      const preview = document.createElement('pre');
      preview.textContent = enquiry;
      formStatus.appendChild(preview);

      const actions = document.createElement('div');
      actions.className = 'status-actions';

      const copyButton = document.createElement('button');
      copyButton.type = 'button';
      copyButton.className = 'button button-outline-dark';
      copyButton.textContent = 'Copy message';

      copyButton.addEventListener('click', async () => {
        let copied = false;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(enquiry);
            copied = true;
          }
        } catch {
          copied = false;
        }

        if (!copied) {
          const area = document.createElement('textarea');
          area.value = enquiry;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          try {
            copied = document.execCommand('copy');
          } catch {
            copied = false;
          }
          area.remove();
        }

        copyButton.textContent = copied ? 'Copied!' : 'Select & copy manually';
        setTimeout(() => {
          copyButton.textContent = 'Copy message';
        }, 2600);
      });

      const whatsappLink = document.createElement('a');
      whatsappLink.className = 'button button-whatsapp';
      whatsappLink.textContent = 'Send via WhatsApp';
      whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiry)}`;
      whatsappLink.target = '_blank';
      whatsappLink.rel = 'noopener noreferrer';

      const clearButton = document.createElement('button');
      clearButton.type = 'button';
      clearButton.className = 'button button-gold';
      clearButton.textContent = 'Start new enquiry';
      clearButton.addEventListener('click', () => {
        form.reset();
        formStatus.hidden = true;
        formStatus.replaceChildren();
        clearError();
        const firstInput = document.getElementById('fullName');
        if (firstInput) firstInput.focus();
      });

      actions.appendChild(copyButton);
      actions.appendChild(whatsappLink);
      actions.appendChild(clearButton);
      formStatus.appendChild(actions);

      formStatus.hidden = false;
      formStatus.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    });
  }

  /* ------------------------------------------------------------------------
     10. Progressive Web App (Service Worker & Install Prompt)
     ------------------------------------------------------------------------ */
  if (
    'serviceWorker' in navigator &&
    (window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1')
  ) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Silent fail so static browsing continues uninterrupted
      });
    });
  }

  const installAppBtn = document.getElementById('installAppBtn');
  let deferredInstallPrompt = null;

  if (installAppBtn) {
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      installAppBtn.hidden = false;
    });

    installAppBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      installAppBtn.disabled = true;
      try {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
      } catch {
        // Prompt cancelled or unavailable
      } finally {
        deferredInstallPrompt = null;
        installAppBtn.disabled = false;
        installAppBtn.hidden = true;
      }
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      installAppBtn.hidden = true;
    });
  }
})();
