/**
 * FILE: js/populate-config.js
 * PURPOSE: Dynamically populates HTML elements with values from CONFIG.
 * DEPENDS ON: js/config.js must be loaded before this script.
 */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof CONFIG === 'undefined') {
    console.warn("CONFIG is not defined. Make sure config.js is loaded before populate-config.js");
    return;
  }

  // 1. Populate text content
  // Usage: <span data-config-text="clinicName"></span>
  const textElements = document.querySelectorAll('[data-config-text]');
  textElements.forEach(el => {
    const key = el.getAttribute('data-config-text');
    if (CONFIG[key]) {
      el.textContent = CONFIG[key];
    }
  });

  // 2. Populate hyperlinks (href)
  // Usage: <a data-config-href="whatsapp">WhatsApp</a>
  // Optional: <a data-config-href="whatsapp" data-wa-text="I would like to book an appointment">
  const hrefElements = document.querySelectorAll('[data-config-href]');
  hrefElements.forEach(el => {
    const key = el.getAttribute('data-config-href');
    if (key === 'whatsapp') {
      const waText = encodeURIComponent(el.getAttribute('data-wa-text') || '');
      el.href = `https://wa.me/${CONFIG.whatsappNumber}${waText ? '?text=' + waText : ''}`;
    } else if (key === 'phone') {
      el.href = `tel:${CONFIG.phone.replace(/[\s+]/g, '')}`;
    } else if (key === 'email') {
      el.href = `mailto:${CONFIG.email}`;
    } else if (CONFIG[key]) {
      el.href = CONFIG[key];
    }
  });

  // 3. Populate form action URLs
  // Usage: <form data-config-action="formspreeId">
  const actionElements = document.querySelectorAll('[data-config-action]');
  actionElements.forEach(el => {
    const key = el.getAttribute('data-config-action');
    if (key === 'formspreeId' && CONFIG.formspreeId && CONFIG.formspreeId !== "PLACEHOLDER") {
      el.action = `https://formspree.io/f/${CONFIG.formspreeId}`;
    }
  });

  // 4. Populate iframe/image sources
  // Usage: <iframe data-config-src="googleMapsEmbed">
  const srcElements = document.querySelectorAll('[data-config-src]');
  srcElements.forEach(el => {
    const key = el.getAttribute('data-config-src');
    if (CONFIG[key] && !CONFIG[key].includes("PLACEHOLDER")) {
      el.src = CONFIG[key];
    }
  });

  // 5. Populate Calendly URLs
  const calendlyElements = document.querySelectorAll('[data-config-calendly]');
  calendlyElements.forEach(el => {
    if (CONFIG.calendlyUrl && !CONFIG.calendlyUrl.includes("PLACEHOLDER")) {
      el.setAttribute('data-url', CONFIG.calendlyUrl + '?hide_gdpr_banner=1');
    }
  });
});
