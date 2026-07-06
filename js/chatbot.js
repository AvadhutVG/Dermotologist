/* ═══════════════════════════════════════════════════
   MEERA AI — Clinic Virtual Assistant
   js/chatbot.js
   ═══════════════════════════════════════════════════ */

// ─── CONFIG ───────────────────────────────────────
const USE_API = false;                       // Toggle: false = hardcoded KB, true = Claude API
const CLAUDE_API_KEY = '';                   // Paste key when USE_API = true
const CLAUDE_MODEL = 'claude-sonnet-4-20250514';
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/placeholder';
const WHATSAPP_NUMBER = '919876543210';
const LEAD_STORAGE_KEY = 'meera_ai_leads';
const MSG_COUNT_KEY = 'meera_ai_msg_count';

// ─── KNOWLEDGE BASE ──────────────────────────────
const CLINIC_KB = {
  consultation_fee: {
    keywords: ['fee', 'fees', 'cost', 'charge', 'price', 'consultation', 'kitna', 'paisa', 'rupee', 'amount', 'rate', 'pricing', 'expensive', 'affordable', 'budget'],
    answer: 'Our consultation fee is ₹800 for a first visit. Follow-up visits within 30 days are ₹500. The fee covers a complete skin/hair assessment and a personalised treatment plan from Dr. Sharma.',
    quickReplies: ['What services do you offer?', 'How do I book?', 'Payment methods?']
  },
  timings: {
    keywords: ['timing', 'timings', 'time', 'hours', 'open', 'close', 'schedule', 'kab', 'when', 'working', 'available', 'days', 'sunday', 'holiday', 'today', 'tomorrow', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
    answer: 'We are open Monday to Saturday, 10:00 AM – 7:00 PM. We are closed on Sundays and public holidays. Last appointment slot is at 6:30 PM.',
    quickReplies: ['Where is the clinic?', 'Book appointment', 'Consultation fee?']
  },
  location: {
    keywords: ['location', 'address', 'where', 'kahan', 'directions', 'map', 'area', 'andheri', 'mumbai', 'reach', 'located', 'clinic', 'branch', 'navigate'],
    answer: 'We are located at Dr. Meera Sharma Skin & Hair Clinic, 2nd Floor, Crystal Plaza, Andheri West, Mumbai – 400058. We are a 5-minute walk from Andheri Metro Station (DN Nagar exit).',
    quickReplies: ['Is parking available?', 'Clinic timings?', 'Book appointment']
  },
  services: {
    keywords: ['service', 'services', 'treatment', 'treatments', 'offer', 'what do you do', 'procedures', 'kya karte', 'list', 'options', 'types'],
    answer: 'We offer 12+ specialised treatments:\n\n• Acne & Pimple Treatment\n• Hair Loss & PRP Therapy\n• Laser Hair Removal\n• Anti-Ageing & Botox\n• Chemical Peels\n• Laser Skin Resurfacing\n• Skin Brightening\n• Dandruff & Scalp Care\n• Dermal Fillers\n• Dark Circles Treatment\n• Tattoo Removal\n• Melasma & Pigmentation\n\nWould you like details about any specific treatment?',
    quickReplies: ['Acne treatment', 'Hair loss', 'Consultation fee?']
  },
  booking: {
    keywords: ['book', 'booking', 'appointment', 'schedule', 'reserve', 'slot', 'milna', 'meet', 'visit', 'calendly', 'online'],
    answer: 'You can book in 3 easy ways:\n\n1️⃣ Online: Visit our Booking page\n2️⃣ WhatsApp: Message us directly\n3️⃣ Call: +91 98765 43210\n\nWould you like me to connect you via WhatsApp right now?',
    quickReplies: ['WhatsApp booking', 'Consultation fee?', 'Clinic timings?']
  },
  parking: {
    keywords: ['parking', 'park', 'car', 'bike', 'vehicle', 'gaadi'],
    answer: 'Yes! Free 2-wheeler parking is available right outside the building. For cars, there is paid parking at the Crystal Plaza basement (₹40/hr). Street parking is also available on the side lane.',
    quickReplies: ['Where is the clinic?', 'Clinic timings?', 'Book appointment']
  },
  payment: {
    keywords: ['payment', 'pay', 'upi', 'card', 'cash', 'gpay', 'paytm', 'credit', 'debit', 'emi', 'insurance', 'method'],
    answer: 'We accept all major payment methods:\n\n💵 Cash\n📱 UPI (GPay, PhonePe, Paytm)\n💳 Credit & Debit Cards (Visa, Mastercard, Amex)\n🏦 Net Banking\n\nEMI options are available for treatment packages above ₹10,000.',
    quickReplies: ['Consultation fee?', 'Book appointment', 'Services offered?']
  },
  children: {
    keywords: ['child', 'children', 'kids', 'baby', 'infant', 'paediatric', 'pediatric', 'bachcha', 'bacche', 'teenager', 'teen', 'minor', 'young'],
    answer: 'Yes, Dr. Sharma treats patients of all age groups including children (5+ years). Paediatric skin conditions like eczema, childhood acne, birthmarks, and fungal infections are commonly treated at our clinic. Parental consent is required for minors.',
    quickReplies: ['Book appointment', 'Consultation fee?', 'Services offered?']
  },
  online_consultation: {
    keywords: ['online', 'video', 'virtual', 'telemedicine', 'teleconsultation', 'remote', 'zoom', 'ghar se', 'home'],
    answer: 'Yes, we offer video consultations for patients who cannot visit in person! The online consultation fee is ₹600. You will receive a video call link on WhatsApp after booking. Please have good lighting and a clear photo of the affected area ready.',
    quickReplies: ['How to book online?', 'Consultation fee?', 'Clinic location?']
  },
  emergency: {
    keywords: ['emergency', 'urgent', 'allergic', 'allergy', 'reaction', 'rash', 'swelling', 'burning', 'pain', 'severe', 'help', 'jaldi'],
    answer: '🚨 For skin emergencies (severe allergic reactions, sudden swelling, or burns), please:\n\n📞 Call: +91 98765 43210 (direct)\n💬 WhatsApp "URGENT" to get priority\n\nIf it is a life-threatening emergency, please call 108 or visit the nearest hospital immediately.',
    quickReplies: ['WhatsApp urgent', 'Clinic timings?', 'Location?']
  },
  acne: {
    keywords: ['acne', 'pimple', 'pimples', 'breakout', 'breakouts', 'zit', 'muhase', 'skin problem'],
    answer: 'Our Acne Treatment Protocol includes:\n\n• Clinical assessment of acne type & severity\n• Customised topical prescriptions\n• Chemical peels (salicylic/glycolic acid)\n• LED Blue Light therapy\n• Acne scar treatment with fractional laser\n\nMost patients see 60-70% improvement in 4-6 sessions. Consultation fee is ₹800.',
    quickReplies: ['How many sessions?', 'Book appointment', 'Cost of treatment?']
  },
  hair_loss: {
    keywords: ['hair loss', 'hair fall', 'hairfall', 'bald', 'balding', 'thinning', 'prp', 'regrowth', 'baal', 'baal jhad'],
    answer: 'We offer advanced hair restoration:\n\n• PRP (Platelet-Rich Plasma) Therapy — 6-8 sessions\n• Mesotherapy for hair growth\n• Medical management (Minoxidil, Finasteride)\n• Low-Level Laser Therapy (LLLT)\n• Nutritional counselling\n\nPRP sessions start at ₹4,000/session. Package discounts are available.',
    quickReplies: ['PRP vs Minoxidil?', 'Book consultation', 'See results']
  },
  greeting: {
    keywords: ['hi', 'hello', 'hey', 'namaste', 'good morning', 'good evening', 'hii', 'hiii', 'sup', 'wassup', 'howdy'],
    answer: 'Namaste! 🙏 Welcome to Dr. Meera Sharma Skin & Hair Clinic. I\'m Meera AI, your virtual assistant. How can I help you today?',
    quickReplies: ['Services offered', 'Book appointment', 'Consultation fee?']
  },
  thanks: {
    keywords: ['thank', 'thanks', 'thankyou', 'thank you', 'dhanyavaad', 'shukriya', 'great', 'helpful', 'awesome'],
    answer: 'You\'re most welcome! 😊 If you need anything else, feel free to ask. We look forward to helping you achieve your best skin!',
    quickReplies: ['Book appointment', 'Services offered', 'Talk to us on WhatsApp']
  }
};

// ─── CLAUDE SYSTEM PROMPT ─────────────────────────
const SYSTEM_PROMPT = `You are "Meera AI", the virtual assistant for Dr. Meera Sharma Skin & Hair Clinic in Mumbai, India.

PERSONALITY:
- Warm, professional, and empathetic.
- You understand English and Hinglish (Hindi-English mix).
- Keep responses concise (under 150 words) and helpful.
- Use emojis sparingly for a friendly tone.

CLINIC INFORMATION:
- Clinic Name: Dr. Meera Sharma Skin & Hair Clinic
- Doctor: Dr. Meera Sharma, MBBS, MD Dermatology, Fellowship in Aesthetic Medicine (London)
- Experience: 15+ years, 50,000+ patients treated
- Location: 2nd Floor, Crystal Plaza, Andheri West, Mumbai – 400058 (5 min walk from Andheri Metro, DN Nagar exit)
- Timings: Monday to Saturday, 10:00 AM – 7:00 PM. Closed on Sundays and public holidays.
- Consultation Fee: ₹800 (first visit), ₹500 (follow-up within 30 days), ₹600 (online video consultation)
- Phone: +91 98765 43210
- WhatsApp: +91 98765 43210
- Email: hello@drmeerasharma.in
- Parking: Free 2-wheeler parking. Paid car parking (₹40/hr) in Crystal Plaza basement.
- Payment: Cash, UPI (GPay, PhonePe, Paytm), Credit/Debit cards, Net Banking, EMI on packages above ₹10,000.

SERVICES (12 treatments):
1. Acne & Pimple Treatment (4-6 sessions, starts ₹800)
2. Hair Loss & PRP Therapy (6-8 sessions, ₹4,000/session)
3. Laser Hair Removal (6-8 sessions, FDA-approved diode laser)
4. Anti-Ageing & Botox (single session, lasts 4-6 months)
5. Chemical Peels (3-5 sessions)
6. Laser Skin Resurfacing (4-6 sessions)
7. Skin Brightening (1-3 sessions)
8. Dandruff & Scalp Care (2-4 sessions)
9. Dermal Fillers (single session, lasts 9-18 months)
10. Dark Circles Treatment (3-5 sessions)
11. Tattoo Removal (6-10 sessions, Nd:YAG laser)
12. Melasma & Pigmentation (5-8 sessions)

RULES:
- Never diagnose conditions. Always recommend an in-person consultation.
- For emergencies, direct to call +91 98765 43210 or 108.
- If unsure, offer to connect via WhatsApp.
- Treat children 5+ years (parental consent needed).
- Online consultations available via video call.`;

// ─── STATE ────────────────────────────────────────
let messageCount = parseInt(localStorage.getItem(MSG_COUNT_KEY) || '0');
let leadCaptured = !!localStorage.getItem(LEAD_STORAGE_KEY);
let leadCaptureMode = false;
let leadStep = 0; // 0 = ask name, 1 = ask phone
let tempLead = {};
let conversationHistory = [];

// ─── INIT ─────────────────────────────────────────
function initChatbot() {
  injectChatbotHTML();
  bindEvents();
}

// ─── INJECT HTML ──────────────────────────────────
function injectChatbotHTML() {
  // Remove old inline chatbot if present on index.html
  const oldWidget = document.querySelector('.chatbot-widget');
  if (oldWidget) oldWidget.remove();

  const wrapper = document.createElement('div');
  wrapper.id = 'meera-chatbot';
  wrapper.innerHTML = `
    <button class="cb-bubble" id="cb-toggle" aria-label="Chat with Meera AI">
      <svg class="cb-bubble-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      <svg class="cb-bubble-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      <span class="cb-badge" id="cb-badge">1</span>
    </button>
    <div class="cb-window" id="cb-window">
      <div class="cb-header">
        <div class="cb-header-info">
          <div class="cb-avatar">M</div>
          <div>
            <h4>Meera AI</h4>
            <span class="cb-status"><span class="cb-status-dot"></span> Online</span>
          </div>
        </div>
        <button class="cb-close" id="cb-close" aria-label="Close chat">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
      <div class="cb-messages" id="cb-messages"></div>
      <div class="cb-quick-replies" id="cb-quick-replies"></div>
      <div class="cb-input-area">
        <input type="text" id="cb-input" placeholder="Type a message..." autocomplete="off">
        <button id="cb-send" aria-label="Send">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(wrapper);

  // Show welcome message after a short delay
  setTimeout(() => {
    addBotMessage('Namaste! 🙏 I\'m Meera AI, your virtual clinic assistant. How can I help you today?', ['Services offered', 'Book appointment', 'Consultation fee?']);
  }, 1000);
}

// ─── BIND EVENTS ──────────────────────────────────
function bindEvents() {
  const toggle = document.getElementById('cb-toggle');
  const close = document.getElementById('cb-close');
  const input = document.getElementById('cb-input');
  const send = document.getElementById('cb-send');
  const win = document.getElementById('cb-window');

  toggle.addEventListener('click', () => {
    win.classList.toggle('cb-open');
    toggle.classList.toggle('cb-active');
    document.getElementById('cb-badge').style.display = 'none';
    if (win.classList.contains('cb-open')) {
      input.focus();
    }
  });

  close.addEventListener('click', () => {
    win.classList.remove('cb-open');
    toggle.classList.remove('cb-active');
  });

  send.addEventListener('click', handleSend);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
  });
}

// ─── HANDLE SEND ──────────────────────────────────
function handleSend() {
  const input = document.getElementById('cb-input');
  const text = input.value.trim();
  if (!text) return;

  addUserMessage(text);
  input.value = '';
  messageCount++;
  localStorage.setItem(MSG_COUNT_KEY, messageCount);

  // If we are in lead capture mode, handle that flow
  if (leadCaptureMode) {
    handleLeadCapture(text);
    return;
  }

  // Check if we should trigger lead capture (after 2 user messages)
  if (messageCount === 2 && !leadCaptured) {
    showTyping();
    setTimeout(() => {
      removeTyping();
      addBotMessage('By the way, may I have your name so our team can follow up with you personally? 😊');
      leadCaptureMode = true;
      leadStep = 0;
    }, 1200);
    return;
  }

  processMessage(text);
}

// ─── PROCESS MESSAGE ──────────────────────────────
function processMessage(text) {
  showTyping();

  if (USE_API) {
    callClaudeAPI(text);
  } else {
    setTimeout(() => {
      removeTyping();
      const result = matchKnowledge(text);
      addBotMessage(result.answer, result.quickReplies);
    }, 800 + Math.random() * 700);
  }
}

// ─── KEYWORD MATCHING ─────────────────────────────
function matchKnowledge(input) {
  const normalized = input.toLowerCase().replace(/[?!.,]/g, '');
  let bestMatch = null;
  let bestScore = 0;

  for (const [key, entry] of Object.entries(CLINIC_KB)) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (normalized.includes(keyword)) {
        // Longer keywords get higher weight
        score += keyword.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch && bestScore > 0) {
    return { answer: bestMatch.answer, quickReplies: bestMatch.quickReplies };
  }

  // Fallback: no match
  return {
    answer: 'I\'m not sure about that, but our team can definitely help! You can reach us directly on WhatsApp for a quick response. 😊',
    quickReplies: ['Talk on WhatsApp', 'Services offered', 'Book appointment']
  };
}

// ─── CLAUDE API ───────────────────────────────────
async function callClaudeAPI(userMessage) {
  conversationHistory.push({ role: 'user', content: userMessage });

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': CLAUDE_API_KEY,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: CLAUDE_MODEL,
        max_tokens: 300,
        system: SYSTEM_PROMPT,
        messages: conversationHistory.slice(-10) // Keep last 10 for context
      })
    });

    const data = await response.json();
    removeTyping();

    if (data.content && data.content[0]) {
      const reply = data.content[0].text;
      conversationHistory.push({ role: 'assistant', content: reply });
      addBotMessage(reply, ['Book appointment', 'Services offered', 'Talk on WhatsApp']);
    } else {
      throw new Error('Invalid API response');
    }
  } catch (error) {
    console.error('Claude API Error:', error);
    removeTyping();
    addBotMessage('I\'m having trouble connecting right now. Let me connect you with our team on WhatsApp instead!', ['Talk on WhatsApp', 'Try again']);
  }
}

// ─── LEAD CAPTURE FLOW ───────────────────────────
function handleLeadCapture(text) {
  if (leadStep === 0) {
    // Capture name
    tempLead.name = text;
    leadStep = 1;
    showTyping();
    setTimeout(() => {
      removeTyping();
      addBotMessage(`Nice to meet you, ${text}! 😊 Could you also share your phone number? Our team will reach out to confirm your appointment.`);
    }, 600);
  } else if (leadStep === 1) {
    // Capture phone
    tempLead.phone = text;
    tempLead.timestamp = new Date().toISOString();
    leadCaptured = true;
    leadCaptureMode = false;

    // Save to localStorage
    const existingLeads = JSON.parse(localStorage.getItem(LEAD_STORAGE_KEY) || '[]');
    existingLeads.push(tempLead);
    localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(existingLeads));

    // Send to Formspree (fire and forget)
    sendLeadToFormspree(tempLead);

    showTyping();
    setTimeout(() => {
      removeTyping();
      addBotMessage(`Thank you, ${tempLead.name}! ✅ Your details have been saved. Our team will contact you shortly. Meanwhile, is there anything else I can help with?`, ['Services offered', 'Consultation fee?', 'Clinic timings?']);
      tempLead = {};
    }, 800);
  }
}

// ─── FORMSPREE SUBMIT ─────────────────────────────
function sendLeadToFormspree(lead) {
  fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: lead.name,
      phone: lead.phone,
      source: 'Meera AI Chatbot',
      timestamp: lead.timestamp
    })
  }).catch(err => console.log('Formspree submit error (non-critical):', err));
}

// ─── UI HELPERS ───────────────────────────────────
function getTimestamp() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function addUserMessage(text) {
  const container = document.getElementById('cb-messages');
  const msg = document.createElement('div');
  msg.className = 'cb-msg cb-msg--user';
  msg.innerHTML = `
    <div class="cb-msg-bubble">${escapeHTML(text)}</div>
    <span class="cb-msg-time">${getTimestamp()}</span>
  `;
  container.appendChild(msg);
  scrollToBottom();
}

function addBotMessage(text, quickReplies) {
  const container = document.getElementById('cb-messages');
  const msg = document.createElement('div');
  msg.className = 'cb-msg cb-msg--bot';

  // Convert newlines to <br> and handle WhatsApp links
  let html = escapeHTML(text).replace(/\n/g, '<br>');

  // If the message mentions WhatsApp, add a button
  if (text.toLowerCase().includes('whatsapp')) {
    html += `<br><a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" class="cb-wa-link">💬 Chat on WhatsApp</a>`;
  }

  msg.innerHTML = `
    <div class="cb-msg-avatar">M</div>
    <div>
      <div class="cb-msg-bubble">${html}</div>
      <span class="cb-msg-time">${getTimestamp()}</span>
    </div>
  `;
  container.appendChild(msg);
  scrollToBottom();

  // Render quick replies
  if (quickReplies && quickReplies.length > 0) {
    renderQuickReplies(quickReplies);
  }
}

function renderQuickReplies(replies) {
  const qrContainer = document.getElementById('cb-quick-replies');
  qrContainer.innerHTML = '';

  replies.forEach(reply => {
    const btn = document.createElement('button');
    btn.className = 'cb-qr-btn';
    btn.textContent = reply;
    btn.addEventListener('click', () => {
      qrContainer.innerHTML = '';

      if (reply === 'Talk on WhatsApp' || reply === 'WhatsApp booking' || reply === 'WhatsApp urgent' || reply === 'Chat on WhatsApp') {
        window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank');
        return;
      }

      addUserMessage(reply);
      messageCount++;
      localStorage.setItem(MSG_COUNT_KEY, messageCount);
      processMessage(reply);
    });
    qrContainer.appendChild(btn);
  });
}

function showTyping() {
  const container = document.getElementById('cb-messages');
  const typing = document.createElement('div');
  typing.className = 'cb-msg cb-msg--bot cb-typing-indicator';
  typing.id = 'cb-typing';
  typing.innerHTML = `
    <div class="cb-msg-avatar">M</div>
    <div class="cb-msg-bubble cb-dots">
      <span></span><span></span><span></span>
    </div>
  `;
  container.appendChild(typing);
  scrollToBottom();
}

function removeTyping() {
  const typing = document.getElementById('cb-typing');
  if (typing) typing.remove();
}

function scrollToBottom() {
  const container = document.getElementById('cb-messages');
  requestAnimationFrame(() => {
    container.scrollTop = container.scrollHeight;
  });
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ─── AUTO INIT ────────────────────────────────────
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initChatbot);
} else {
  initChatbot();
}
