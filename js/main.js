/* ==========================================================================
   WebCare — site behaviour
   Everything is configured from the SITE object below. Replace the placeholder
   WhatsApp number, phone number and email before launch.
   ========================================================================== */

'use strict';

const SITE = {
  whatsappNumber: '15550000000', // digits only, with country code, no + or spaces
  phoneDisplay: '+1 (555) 000-0000',
  email: 'hello@webcare.studio',
  messages: {
    assessment: "Hello WebCare, I'd like a free website review for my business.",
    general: "Hello WebCare, I'd like to ask a question about your services.",
    contact: "Hello WebCare, I'd like to discuss a website project.",
    'service-development': "Hello WebCare, I'd like to discuss a website design and development project.",
    'service-management': "Hello WebCare, I'd like to discuss ongoing website management.",
    'service-maintenance': "Hello WebCare, I'd like to discuss website care and maintenance.",
    'service-hosting': "Hello WebCare, I'd like to discuss hosting and technical support.",
    'pricing-basic': "Hello WebCare, I'm interested in the Launch Website package (from $950).",
    'pricing-business': "Hello WebCare, I'm interested in the Business Website package (from $1,900).",
    'pricing-advanced': "Hello WebCare, I'd like to discuss a Custom or E-commerce build (from $3,500).",
    'pricing-payg': "Hello WebCare, I'd like to ask about ad-hoc website support ($85+ per task).",
    'pricing-basic-maintenance': "Hello WebCare, I'd like to ask about the Essential Care plan ($149/month).",
    'pricing-managed': "Hello WebCare, I'd like to ask about the Growth Care plan ($299/month).",
    'pricing-help': "Hello WebCare, I need help choosing the right website package.",
    'work-examples': "Hello WebCare, I'd like to see examples of relevant website work.",
    faq: "Hello WebCare, I have a question about your website services.",
    'footer-cta': "Hello WebCare, I'd like to start a project.",
    footer: "Hello WebCare, I'd like to chat about my website.",
    floating: "Hello WebCare, I'd like to chat about my website."
  }
};

const whatsappUrl = (message) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

/* --------------------------------------------------------------------------
   Contact details, WhatsApp links and year
   -------------------------------------------------------------------------- */
function applySiteDetails() {
  document.querySelectorAll('[data-wa]').forEach((link) => {
    const key = link.dataset.wa;
    const message = SITE.messages[key] || SITE.messages.general;
    link.href = whatsappUrl(message);
    link.target = '_blank';
    link.rel = 'noopener';
  });

  document.querySelectorAll('[data-email]').forEach((link) => {
    link.href = `mailto:${SITE.email}`;
  });

  document.querySelectorAll('[data-email-text]').forEach((node) => {
    node.textContent = SITE.email;
  });

  document.querySelectorAll('[data-phone-display]').forEach((node) => {
    node.textContent = SITE.phoneDisplay;
  });

  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = new Date().getFullYear();
  });
}

/* --------------------------------------------------------------------------
   Header, scroll spy and mobile navigation
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;

  const updateOnScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);

    if (sections.length) {
      const position = window.scrollY + 140;
      const orderedSections = sections
        .slice()
        .sort((a, b) => a.offsetTop - b.offsetTop);
      let current = orderedSections[0];

      orderedSections.forEach((section) => {
        if (section.offsetTop <= position) current = section;
      });

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = orderedSections[orderedSections.length - 1];
      }

      navLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${current.id}`) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });

  window.addEventListener('resize', updateOnScroll, { passive: true });
  updateOnScroll();
}

function initMobileNav() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  const desktop = window.matchMedia('(min-width: 1024px)');

  const closeMenu = (returnFocus = false) => {
    if (menu.hidden) return;
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
    if (returnFocus) toggle.focus();
  };

  const openMenu = () => {
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
  };

  toggle.addEventListener('click', () => {
    if (menu.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('click', (event) => {
    if (menu.hidden) return;
    if (!event.target.closest('.site-header')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) closeMenu(true);
  });

  const handleViewportChange = (event) => {
    if (event.matches) closeMenu();
  };

  if (typeof desktop.addEventListener === 'function') {
    desktop.addEventListener('change', handleViewportChange);
  } else {
    desktop.addListener(handleViewportChange);
  }
}

/* --------------------------------------------------------------------------
   Reveal-on-scroll (respects reduced motion)
   -------------------------------------------------------------------------- */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -8% 0px'
  });

  items.forEach((item) => observer.observe(item));
}

/* --------------------------------------------------------------------------
   Enquiry form: validates, then hands the message to WhatsApp.
   No data is sent to or stored on this website.
   -------------------------------------------------------------------------- */
function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  form.setAttribute('novalidate', '');

  const status = document.getElementById('form-status');

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate(value) {
        if (!value.trim()) return 'Please enter your name.';
        if (value.trim().length < 2) return 'Please enter your full name.';
        return '';
      }
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate(value) {
        const trimmed = value.trim();
        if (!trimmed) return 'Please enter your email address.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)
          ? ''
          : 'Enter a valid email address.';
      }
    },
    business: {
      input: document.getElementById('business'),
      error: document.getElementById('business-error'),
      validate() {
        return '';
      }
    },
    phone: {
      input: document.getElementById('phone'),
      error: document.getElementById('phone-error'),
      validate(value) {
        const trimmed = value.trim();
        if (!trimmed) return '';
        const digits = trimmed.replace(/\D/g, '');
        return digits.length >= 7 ? '' : 'Enter a valid phone number, or leave this blank.';
      }
    },
    service: {
      input: document.getElementById('service'),
      error: document.getElementById('service-error'),
      validate(value) {
        if (!value) return 'Please choose a service.';
        return '';
      }
    },
    budget: {
      input: document.getElementById('budget'),
      error: document.getElementById('budget-error'),
      validate() {
        return '';
      }
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate(value) {
        if (!value.trim()) return 'Please tell us about the project.';
        if (value.trim().length < 10) return 'Please add a little more detail (at least 10 characters).';
        return '';
      }
    }
  };

  const entries = Object.values(fields);

  const setFieldState = (field, message) => {
    const wrapper = field.input.closest('.field');
    if (message) {
      field.error.textContent = message;
      field.input.setAttribute('aria-invalid', 'true');
      if (wrapper) wrapper.classList.add('has-error');
    } else {
      field.error.textContent = '';
      field.input.removeAttribute('aria-invalid');
      if (wrapper) wrapper.classList.remove('has-error');
    }
  };

  const validateField = (field) => {
    const message = field.validate(field.input.value);
    setFieldState(field, message);
    return !message;
  };

  entries.forEach((field) => {
    const eventName = field.input.tagName === 'SELECT' ? 'change' : 'input';

    field.input.addEventListener(eventName, () => {
      if (status) {
        status.textContent = '';
        status.classList.remove('form-status--error');
      }
      if (field.error.textContent) validateField(field);
    });

    field.input.addEventListener('blur', () => {
      if (field.input.value || field.error.textContent) validateField(field);
    });
  });

  const buildMessage = () => {
    const name = fields.name.input.value.trim();
    const email = fields.email.input.value.trim();
    const business = fields.business.input.value.trim();
    const phone = fields.phone.input.value.trim();
    const service = fields.service.input.value;
    const budget = fields.budget.input.value;
    const message = fields.message.input.value.trim();

    const lines = [
      'New project enquiry — WebCare',
      '',
      `Name: ${name}`,
      `Email: ${email}`
    ];

    if (business) lines.push(`Company: ${business}`);
    if (phone) lines.push(`WhatsApp / phone: ${phone}`);

    lines.push(`Service: ${service}`);

    if (budget) lines.push(`Budget: ${budget}`);

    lines.push('', 'Project details:', message);

    return lines.join('\n');
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalid = null;
    entries.forEach((field) => {
      const valid = validateField(field);
      if (!valid && !firstInvalid) firstInvalid = field.input;
    });

    if (firstInvalid) {
      if (status) {
        status.textContent = 'Please check the highlighted fields and try again.';
        status.classList.add('form-status--error');
      }
      firstInvalid.focus();
      return;
    }

    const url = whatsappUrl(buildMessage());

    if (status) {
      status.classList.remove('form-status--error');
      status.replaceChildren();

      const text = document.createElement('span');
      text.textContent = 'WhatsApp is opening with your project details ready to send. ';

      const fallback = document.createElement('a');
      fallback.href = url;
      fallback.target = '_blank';
      fallback.rel = 'noopener';
      fallback.textContent = 'Open WhatsApp manually';

      status.append(text, fallback);
    }

    window.open(url, '_blank', 'noopener');
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
applySiteDetails();
initHeader();
initMobileNav();
initReveal();
initEnquiryForm();
