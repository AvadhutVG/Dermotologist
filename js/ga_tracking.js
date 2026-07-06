/**
 * GOOGLE ANALYTICS 4 - CUSTOM TRACKING
 * Tracks key conversions and events across the clinic website.
 * Note: Replace 'G-XXXXXXXXXX' with your actual GA4 Measurement ID.
 */

const GA4_MEASUREMENT_ID = (typeof CONFIG !== 'undefined' && CONFIG.ga4Id !== "G-PLACEHOLDER") ? CONFIG.ga4Id : 'G-XXXXXXXXXX';

// 1. Initialize gtag.js
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', GA4_MEASUREMENT_ID);

// Add the Google Tag Manager script to the head dynamically
(function() {
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.appendChild(script);
})();

// 2. Track Custom Events
document.addEventListener('DOMContentLoaded', () => {

  // A. WhatsApp Clicks
  // Assumes WhatsApp links contain 'wa.me' or have a class 'btn--whatsapp'
  const waLinks = document.querySelectorAll('a[href*="wa.me"], .btn--whatsapp');
  waLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      gtag('event', 'whatsapp_click', {
        'event_category': 'Engagement',
        'event_label': link.innerText.trim() || 'WhatsApp Button'
      });
    });
  });

  // B. Phone Clicks
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  phoneLinks.forEach(link => {
    link.addEventListener('click', () => {
      gtag('event', 'phone_click', {
        'event_category': 'Engagement',
        'event_label': link.getAttribute('href')
      });
    });
  });

  // C. General Form Submissions
  const forms = document.querySelectorAll('form:not(#assessment-form)');
  forms.forEach(form => {
    form.addEventListener('submit', () => {
      gtag('event', 'form_submit', {
        'event_category': 'Lead',
        'event_label': form.id || 'General Form'
      });
    });
  });

  // D. Chatbot Opens
  const chatbotToggle = document.getElementById('cb-toggle') || document.getElementById('chatbot-toggle');
  if (chatbotToggle) {
    chatbotToggle.addEventListener('click', () => {
      // Only track if it's opening, not closing
      if (!chatbotToggle.classList.contains('cb-active')) {
        gtag('event', 'chatbot_open', {
          'event_category': 'Engagement',
          'event_label': 'Meera AI'
        });
      }
    });
  }

});

// E. Quiz Completions
// We hook into the global quiz result rendering function or localStorage event
// For a robust implementation, you can call trackQuizComplete() from quiz.js
window.trackQuizComplete = function(concern, urgency) {
  gtag('event', 'quiz_complete', {
    'event_category': 'Lead',
    'concern_type': concern,
    'urgency_level': urgency
  });
};

// F. Photo Assessment Submissions
window.trackPhotoSubmit = function(hasPhotos) {
  gtag('event', 'photo_submit', {
    'event_category': 'Lead',
    'included_photos': hasPhotos ? 'Yes' : 'No'
  });
};

// Optional: Wrap native fetch if you want to automatically intercept Formspree submits
const originalFetch = window.fetch;
window.fetch = async function(...args) {
  const url = args[0];
  if (typeof url === 'string' && url.includes('formspree.io')) {
    // If it's the assessment form
    if (args[1] && args[1].body instanceof FormData) {
      const hasPhotos = Array.from(args[1].body.keys()).some(key => key.includes('photo_'));
      window.trackPhotoSubmit(hasPhotos);
    }
  }
  return originalFetch.apply(this, args);
};
