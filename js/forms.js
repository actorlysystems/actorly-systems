import { SITE_CONFIG } from '../data/site-config.js';

/**
 * Actorly Systems — Accessible Enquiry Form Validation & Static Submission
 */
export function initEnquiryForm() {
  const form = document.getElementById('project-enquiry-form');
  if (!form) return;

  const statusBox = document.getElementById('form-status');
  const submitBtn = form.querySelector('button[type="submit"]');
  const endpoint = SITE_CONFIG.form.endpoint;
  const isConfigured = endpoint && endpoint !== 'PLACEHOLDER_FORM_ENDPOINT' && endpoint.startsWith('https://');

  if (!isConfigured && statusBox) {
    statusBox.hidden = false;
    statusBox.className = 'form-status form-status--warning';
    statusBox.textContent =
      `Online form delivery is currently in setup. You can validate your brief below or email us directly at ${SITE_CONFIG.email}.`;
  }

  const setFieldError = (field, message) => {
    const errorEl = form.querySelector(`[data-error-for="${field.id}"]`);
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
    } else {
      field.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
    }
  };

  const validateField = (field) => {
    const val = field.value.trim();
    if (field.hasAttribute('required') && !val) {
      setFieldError(field, 'This field is required.');
      return false;
    }
    if (field.type === 'email' && val) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(val)) {
        setFieldError(field, 'Please enter a valid email address.');
        return false;
      }
    }
    if (field.type === 'url' && val) {
      try {
        const parsed = new URL(val);
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          setFieldError(field, 'Please include https:// or http:// in the URL.');
          return false;
        }
      } catch {
        setFieldError(field, 'Please enter a valid website URL (e.g. https://example.com).');
        return false;
      }
    }
    setFieldError(field, '');
    return true;
  };

  const fields = form.querySelectorAll('input:not([type="hidden"]):not([name="_honey"]), select, textarea');
  fields.forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Honeypot check
    const honey = form.querySelector('input[name="_honey"]');
    if (honey && honey.value.trim() !== '') {
      return;
    }

    let firstInvalid = null;
    let allValid = true;
    fields.forEach((field) => {
      if (!validateField(field)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = field;
      }
    });

    if (!allValid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (!isConfigured) {
      if (statusBox) {
        statusBox.hidden = false;
        statusBox.className = 'form-status form-status--warning';
        statusBox.textContent =
          `Your details are validated, but no external form endpoint is configured yet. Please send your enquiry directly to ${SITE_CONFIG.email}.`;
      }
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending enquiry...';
    }

    try {
      const formData = new FormData(form);
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });

      const data = await response.json().catch(() => null);

      if (response.ok && (!data || data.success !== 'false')) {
        form.reset();
        if (statusBox) {
          statusBox.hidden = false;
          statusBox.className = 'form-status form-status--success';
          statusBox.textContent =
            'Thank you. Your project enquiry has been sent to Actorly Systems, and a confirmation email will be sent to your inbox.';
        }
      } else {
        throw new Error((data && data.message) || 'Submission rejected');
      }
    } catch {
      if (statusBox) {
        statusBox.hidden = false;
        statusBox.className = 'form-status form-status--warning';
        statusBox.textContent =
          `We could not deliver your enquiry automatically right now. Please email ${SITE_CONFIG.email} directly.`;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Project Enquiry';
      }
    }
  });
}
