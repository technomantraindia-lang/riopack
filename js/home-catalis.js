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

  // Shared FormSubmit handler -> sales@riopack.com
  async function submitToSalesEmail(formEl, subject, onSuccess, onError) {
    const formData = new FormData(formEl);
    const payload = {};
    formData.forEach((value, key) => {
      payload[key] = value;
    });
    payload._subject = subject;
    payload._template = 'table';
    payload._captcha = 'false';

    try {
      const response = await fetch('https://formsubmit.co/ajax/sales@riopack.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && (result.success === 'true' || result.success === true || !result.error)) {
        onSuccess();
      } else {
        throw new Error(result.message || 'Submission error');
      }
    } catch (err) {
      onError(payload);
    }
  }

  // Homepage inline quote form (#riopakQuoteForm)
  const quoteForm = document.getElementById('riopakQuoteForm');
  const formStatus = document.getElementById('formStatus');
  if (quoteForm && formStatus) {
    const submitBtn = quoteForm.querySelector('button[type="submit"]');
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = quoteForm.querySelector('#leadName')?.value?.trim() || 'Customer';
      const product = productSelect?.value || 'Packaging Machinery';
      const originalBtnText = submitBtn ? submitBtn.innerHTML : '';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Enquiry...';
      }

      submitToSalesEmail(
        quoteForm,
        `New RIOPAK Quote Enquiry — ${product} (${name})`,
        () => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
          }
          quoteForm.reset();
          formStatus.style.background = '#dcfce7';
          formStatus.style.color = '#15803d';
          formStatus.textContent = `Thank you, ${name}. Your enquiry for ${product} has been sent to sales@riopack.com — our Vadodara engineering team will contact you shortly.`;
          formStatus.style.display = 'block';
        },
        (payload) => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
          }
          const bodyLines = Object.entries(payload)
            .filter(([k]) => !k.startsWith('_'))
            .map(([k, v]) => `${k}: ${v}`)
            .join('\n');
          const mailtoUrl = `mailto:sales@riopack.com?subject=${encodeURIComponent(`RIOPAK Quote Enquiry — ${product}`)}&body=${encodeURIComponent(bodyLines)}`;
          formStatus.style.background = '#fff4ef';
          formStatus.style.color = '#9a3412';
          formStatus.innerHTML = `Could not send automatically. <a href="${mailtoUrl}" style="color:#e8501a;text-decoration:underline;font-weight:700;">Click here to send directly to sales@riopack.com</a>.`;
          formStatus.style.display = 'block';
        }
      );
    });
  }

  // Contact page consultation form (#consultationForm)
  const consultForm = document.getElementById('consultationForm');
  const formAlert = document.getElementById('formAlert');
  const consultSubmitBtn = document.getElementById('submitBtn');
  if (consultForm && formAlert) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullName')?.value?.trim() || '';
      const company = document.getElementById('companyName')?.value?.trim() || '';
      const email = document.getElementById('email')?.value?.trim() || '';
      const phone = document.getElementById('phone')?.value?.trim() || '';

      if (!name || !company || !email || !phone) {
        formAlert.className = 'form-alert';
        formAlert.style.display = 'block';
        formAlert.style.background = '#fef2f2';
        formAlert.style.color = '#b91c1c';
        formAlert.style.border = '1px solid #fecaca';
        formAlert.textContent = 'Please fill out all required fields (*).';
        return;
      }

      const originalText = consultSubmitBtn ? consultSubmitBtn.innerHTML : '';
      if (consultSubmitBtn) {
        consultSubmitBtn.disabled = true;
        consultSubmitBtn.innerHTML = 'Submitting Consultation Request...';
      }

      submitToSalesEmail(
        consultForm,
        `RIOPAK Engineering Consultation — ${company} (${name})`,
        () => {
          if (consultSubmitBtn) {
            consultSubmitBtn.disabled = false;
            consultSubmitBtn.innerHTML = originalText;
          }
          consultForm.reset();
          formAlert.className = 'form-alert success';
          formAlert.style.display = 'flex';
          formAlert.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            <div>
              <strong>Thank you, ${name}!</strong> Your consultation request has been sent to <strong>sales@riopack.com</strong>. Our senior engineering team will review your specifications and respond within 24 business hours.
            </div>
          `;
          formAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        },
        (payload) => {
          if (consultSubmitBtn) {
            consultSubmitBtn.disabled = false;
            consultSubmitBtn.innerHTML = originalText;
          }
          const bodyLines = Object.entries(payload)
            .filter(([k]) => !k.startsWith('_'))
            .map(([k, v]) => `${k}: ${v}`)
            .join('\n');
          const mailtoUrl = `mailto:sales@riopack.com?subject=${encodeURIComponent(`RIOPAK Engineering Consultation — ${company}`)}&body=${encodeURIComponent(bodyLines)}`;
          formAlert.className = 'form-alert';
          formAlert.style.display = 'block';
          formAlert.style.background = '#fff4ef';
          formAlert.style.color = '#9a3412';
          formAlert.style.border = '1px solid rgba(232, 80, 26, 0.3)';
          formAlert.innerHTML = `Could not send automatically. <a href="${mailtoUrl}" style="color:#e8501a;text-decoration:underline;font-weight:700;">Click here to send directly to sales@riopack.com</a>.`;
          formAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      );
    });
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
