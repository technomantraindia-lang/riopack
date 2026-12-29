document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Application category filter tabs
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.pack-card, .industry-card');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      cards.forEach((card) => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Pre-fill product in quote form when clicking a pack card CTA
  const productSelect = document.getElementById('productToPack');
  document.querySelectorAll('[data-select-product]').forEach((link) => {
    link.addEventListener('click', () => {
      const value = link.getAttribute('data-select-product');
      if (productSelect && value) {
        productSelect.value = value;
      }
    });
  });

  // Set dynamic _next redirect URL and dynamic _subject for FormSubmit
  const baseUrl = window.location.href.split('?')[0].split('#')[0];
  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';

  const quoteForm = document.getElementById('riopakQuoteForm');
  const formStatus = document.getElementById('formStatus');
  if (quoteForm) {
    const nextInput = document.getElementById('quoteNextUrl');
    if (nextInput && isHttp) {
      nextInput.value = `${baseUrl}?submitted=1#quote-form`;
    }
    quoteForm.addEventListener('submit', () => {
      const name = quoteForm.querySelector('#leadName')?.value?.trim() || 'Customer';
      const product = productSelect?.value || 'Packaging Machinery';
      const subjectInput = quoteForm.querySelector('input[name="_subject"]');
      if (subjectInput) {
        subjectInput.value = `New RIOPAK Quote Enquiry — ${product} (${name})`;
      }
      const submitBtn = quoteForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Enquiry...';
      }
    });
  }

  const consultForm = document.getElementById('consultationForm');
  const formAlert = document.getElementById('formAlert');
  if (consultForm) {
    const nextInput = document.getElementById('consultNextUrl');
    if (nextInput && isHttp) {
      nextInput.value = `${baseUrl}?submitted=1#consultation`;
    }
    consultForm.addEventListener('submit', () => {
      const name = document.getElementById('fullName')?.value?.trim() || 'Customer';
      const company = document.getElementById('companyName')?.value?.trim() || '';
      const subjectInput = consultForm.querySelector('input[name="_subject"]');
      if (subjectInput) {
        subjectInput.value = `RIOPAK Engineering Consultation — ${company || name} (${name})`;
      }
      const submitBtn = document.getElementById('submitBtn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting Consultation Request...';
      }
    });
  }

  // Show confirmation banner after FormSubmit redirect (?submitted=1)
  const params = new URLSearchParams(window.location.search);
  if (params.get('submitted') === '1') {
    if (formStatus) {
      formStatus.style.background = '#dcfce7';
      formStatus.style.color = '#15803d';
      formStatus.textContent = 'Thank you! Your enquiry has been sent to sales@riopack.com — our Vadodara engineering team will contact you shortly.';
      formStatus.style.display = 'block';
    }
    if (formAlert) {
      formAlert.className = 'form-alert success';
      formAlert.style.display = 'flex';
      formAlert.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        <div>
          <strong>Thank you!</strong> Your consultation request has been sent to <strong>sales@riopack.com</strong>. Our senior engineering team will review your specifications and respond within 24 business hours.
        </div>
      `;
    }
  }

  // Inject Floating WhatsApp Button across all pages
  if (!document.querySelector('.whatsapp-float')) {
    const waBtn = document.createElement('a');
    waBtn.href = 'https://wa.me/919712770961?text=Hello%20RIOPAK%20Team%2C%20I%20would%20like%20to%20enquire%20about%20your%20packaging%20machinery.';
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
    waBtn.className = 'whatsapp-float';
    waBtn.setAttribute('aria-label', 'Chat with RIOPAK on WhatsApp');
    waBtn.innerHTML = `
      <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
        <path d="M16.004 3C8.832 3 3 8.832 3 16.004c0 2.558.74 5.055 2.14 7.194L3.63 28.72l5.676-1.488A12.94 12.94 0 0 0 16.004 29C23.176 29 29 23.168 29 16.004 29 8.832 23.176 3 16.004 3zm7.588 18.294c-.32.9-1.872 1.72-2.584 1.828-.66.1-1.496.142-2.412-.152-.556-.178-1.27-.414-2.182-.808-3.838-1.658-6.344-5.524-6.536-5.78-.19-.256-1.56-2.076-1.56-3.96 0-1.884.988-2.81 1.338-3.194.35-.384.764-.48 1.018-.48.254 0 .51.002.732.014.234.012.55-.09.86.656.32.768 1.084 2.652 1.18 2.844.096.192.16.416.032.672-.128.256-.192.416-.384.64-.192.224-.404.5-.576.672-.192.192-.392.4-.168.784.224.384.996 1.644 2.14 2.664 1.47 1.31 2.71 1.716 3.094 1.908.384.192.608.16.832-.096.224-.256.96-1.12 1.216-1.504.256-.384.512-.32.864-.192.352.128 2.236 1.054 2.62 1.246.384.192.64.288.736.448.096.16.096.928-.224 1.828z"/>
      </svg>
      <span>WhatsApp</span>
    `;
    document.body.appendChild(waBtn);
  }

  // Scroll reveal observer for elements with [data-reveal]
  const revealElements = document.querySelectorAll('[data-reveal]');
  if (revealElements.length && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -30px 0px',
      threshold: 0.1
    });
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('revealed'));
  }
});
