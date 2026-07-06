/* ═══════════════════════════════════════════════════
   ADVANCED SKIN CONCERN QUIZ
   js/quiz.js
   ═══════════════════════════════════════════════════ */

const QUIZ_STORAGE_KEY = 'meera_clinic_quiz_result';
const QUIZ_WHATSAPP = '919876543210';

const QUIZ_DATA = {
  step1: {
    question: "What's your main skin or hair concern?",
    options: ["Acne", "Hair Loss", "Pigmentation", "Anti-Ageing", "Laser", "General Checkup"]
  },
  step2: {
    "Acne": {
      question: "What type of acne are you experiencing?",
      options: ["Hormonal (Jawline/Chin)", "Teenage (Forehead/Cheeks)", "Adult (Random breakouts)", "Cystic (Deep, painful bumps)"]
    },
    "Hair Loss": {
      question: "What pattern of hair loss do you notice?",
      options: ["Overall thinning", "Patches", "Receding hairline", "Post-pregnancy hair fall"]
    },
    "Pigmentation": {
      question: "What type of pigmentation is it?",
      options: ["Dark spots (Post-acne)", "Melasma (Patches on cheeks)", "Uneven skin tone", "Sun damage/Freckles"]
    },
    "Anti-Ageing": {
      question: "What is your primary ageing concern?",
      options: ["Fine lines & Wrinkles", "Sagging skin", "Dullness", "Volume loss (Hollow cheeks/eyes)"]
    },
    "Laser": {
      question: "What area do you want treated?",
      options: ["Facial hair", "Full body hair", "Tattoo removal", "Scar reduction"]
    },
    "General Checkup": {
      question: "What are you looking for?",
      options: ["Routine skin check", "Moles/Warts check", "Custom skincare routine", "Allergy check"]
    }
  },
  step3: {
    question: "How long have you had this concern?",
    options: ["Just started (Under 1 month)", "Few months (1-6 months)", "Over 6 months", "Years"]
  },
  step4: {
    question: "What is your age group?",
    options: ["Under 20", "20-30", "30-45", "45+"]
  },
  step5: {
    question: "Have you tried treatments for this before?",
    options: ["Yes, nothing worked", "Yes, partial improvement", "No, first time seeking help"]
  }
};

function generateResult(answers) {
  const [concern, type, duration, age, history] = answers;
  let diagnosis = '';
  let treatment = '';
  let sessions = '';
  let cost = '';
  let urgency = 'Moderate';

  if (concern === 'Acne') {
    if (type.includes('Cystic')) {
      diagnosis = `Severe cystic acne requires immediate medical intervention to prevent permanent scarring.`;
      treatment = `Isotretinoin Protocol + Intralesional Injections + Blue Light Therapy`;
      sessions = `Monthly follow-ups for 4-6 months`;
      cost = `₹1,500 - ₹3,000 / month (Medicines + Therapy)`;
      urgency = `Should see doctor soon`;
    } else if (type.includes('Hormonal')) {
      diagnosis = `Hormonal acne often flares up around the jawline and requires addressing the internal trigger along with topical care.`;
      treatment = `Hormonal evaluation + Salicylic Peels + Targeted Topicals`;
      sessions = `3-5 Peel Sessions`;
      cost = `₹2,500 - ₹4,000 / session`;
    } else {
      diagnosis = `Standard acne breakouts that can be effectively managed with the right active ingredients and clinical exfoliation.`;
      treatment = `Chemical Peels (Glycolic/Salicylic) + Custom Skincare Plan`;
      sessions = `3-4 Sessions`;
      cost = `₹2,000 - ₹3,500 / session`;
      urgency = history.includes('nothing worked') ? 'Moderate' : 'Mild';
    }
  } else if (concern === 'Hair Loss') {
    if (type.includes('Receding')) {
      diagnosis = `Pattern baldness (Androgenetic Alopecia). Early intervention is key to preserving follicles.`;
      treatment = `PRP Therapy + Minoxidil/Finasteride Prescription`;
      sessions = `6-8 PRP Sessions`;
      cost = `₹4,000 - ₹6,000 / session`;
      urgency = `Should see doctor soon`;
    } else if (type.includes('Post-pregnancy')) {
      diagnosis = `Telogen Effluvium due to postpartum hormonal shifts. Usually temporary but recovery can be accelerated.`;
      treatment = `Hair Peptides + Nutritional Supplements + Low Level Laser`;
      sessions = `4-6 Sessions`;
      cost = `₹2,000 - ₹3,500 / session`;
      urgency = `Mild`;
    } else {
      diagnosis = `Generalised hair thinning requiring follicle stimulation.`;
      treatment = `Mesotherapy + Biotin Supplements`;
      sessions = `6 Sessions`;
      cost = `₹3,000 - ₹5,000 / session`;
    }
  } else if (concern === 'Pigmentation') {
    if (type.includes('Melasma')) {
      diagnosis = `Melasma is a chronic condition triggered by hormones and sun. It requires a gentle, sustained approach.`;
      treatment = `Q-Switch Laser Toning + Depigmenting Creams + Strict Sun Protection`;
      sessions = `6-10 Sessions`;
      cost = `₹3,500 - ₹6,000 / session`;
    } else {
      diagnosis = `Superficial pigmentation and uneven skin tone from sun exposure or post-inflammatory hyperpigmentation.`;
      treatment = `Skin Brightening Peels (Lactic/Mandelic) + Vitamin C Infusion`;
      sessions = `3-5 Sessions`;
      cost = `₹2,500 - ₹4,500 / session`;
    }
  } else if (concern === 'Anti-Ageing') {
    if (type.includes('Volume loss')) {
      diagnosis = `Volume loss in cheeks/under-eyes occurs as we age and lose fat pads/collagen.`;
      treatment = `Hyaluronic Acid Dermal Fillers`;
      sessions = `Single Session (Lasts 12-18 months)`;
      cost = `₹20,000 - ₹35,000 / syringe`;
      urgency = `Mild`;
    } else if (type.includes('Fine lines')) {
      diagnosis = `Dynamic wrinkles caused by repeated facial expressions.`;
      treatment = `Botox / Neuromodulators`;
      sessions = `Single Session (Lasts 4-6 months)`;
      cost = `₹12,000 - ₹25,000 / area`;
      urgency = `Mild`;
    } else {
      diagnosis = `General loss of skin elasticity and dullness.`;
      treatment = `Microneedling (Dermapen) + PRP (Vampire Facial)`;
      sessions = `3-4 Sessions`;
      cost = `₹6,000 - ₹10,000 / session`;
    }
  } else if (concern === 'Laser') {
    if (type.includes('Tattoo')) {
      diagnosis = `Unwanted tattoo ink embedded in the dermis. Black ink is easiest to remove.`;
      treatment = `Nd:YAG Q-Switch Laser Tattoo Removal`;
      sessions = `6-12 Sessions (depending on size/color)`;
      cost = `₹2,000 - ₹10,000 / session`;
    } else {
      diagnosis = `Unwanted hair growth requiring follicle destruction.`;
      treatment = `Triple Wavelength Diode Laser Hair Reduction`;
      sessions = `6-8 Sessions`;
      cost = `₹1,500 - ₹15,000 / session (depending on body part)`;
    }
  } else {
    diagnosis = `A comprehensive dermatological assessment to evaluate your overall skin health.`;
    treatment = `Detailed Skin Analysis + Personalised Routine Formulation`;
    sessions = `1 Consultation`;
    cost = `₹800`;
    urgency = `Mild`;
  }

  if (duration === 'Years' && history.includes('nothing worked')) {
    urgency = 'Should see doctor soon';
  }

  return { diagnosis, treatment, sessions, cost, urgency };
}

const quizApp = document.getElementById('quiz-app');
let currentStep = 1;
let userAnswers = [];

function initQuiz() {
  if(!quizApp) return;
  const saved = localStorage.getItem(QUIZ_STORAGE_KEY);
  if (saved) {
    const data = JSON.parse(saved);
    renderWelcomeBack(data);
  } else {
    renderStep1();
  }
}

function renderWelcomeBack(data) {
  quizApp.innerHTML = `
    <div class="quiz-welcome-back fade-in text-center">
      <div class="qr-icon mx-auto"><i data-lucide="user-check"></i></div>
      <h3 class="quiz-q-title mt-4">Welcome Back!</h3>
      <p class="text-secondary mb-6">We remember you took our quiz previously regarding <strong>${data.answers[0]}</strong>.</p>
      <div style="display:flex; gap:16px; justify-content:center; flex-wrap:wrap;">
        <button class="btn btn--primary" onclick="showResult(true)">View Last Result</button>
        <button class="btn btn--outline" onclick="renderStep1()">Retake Quiz</button>
      </div>
    </div>
  `;
  if(window.lucide) lucide.createIcons();
}

function renderProgressBar() {
  const percent = ((currentStep - 1) / 5) * 100;
  return `
    <div class="quiz-progress-bar">
      <div class="quiz-progress-fill" style="width: ${percent}%;"></div>
    </div>
    <div class="quiz-step-count">Step ${currentStep} of 5</div>
  `;
}

function renderStep1() {
  currentStep = 1;
  userAnswers = [];
  
  let html = renderProgressBar();
  html += `
    <div class="quiz-question-container fade-in">
      <h3 class="quiz-q-title">${QUIZ_DATA.step1.question}</h3>
      <div class="quiz-options-grid">
        ${QUIZ_DATA.step1.options.map(opt => `
          <button class="quiz-opt-btn" onclick="handleAnswer(1, '${opt}')">${opt}</button>
        `).join('')}
      </div>
    </div>
  `;
  quizApp.innerHTML = html;
}

function renderStep2() {
  const concern = userAnswers[0];
  const qData = QUIZ_DATA.step2[concern];
  
  let html = renderProgressBar();
  html += `
    <div class="quiz-question-container fade-in">
      <button class="quiz-back-btn" onclick="goBack(1)"><i data-lucide="arrow-left"></i> Back</button>
      <h3 class="quiz-q-title">${qData.question}</h3>
      <div class="quiz-options-grid">
        ${qData.options.map(opt => `
          <button class="quiz-opt-btn" onclick="handleAnswer(2, '${opt}')">${opt}</button>
        `).join('')}
      </div>
    </div>
  `;
  quizApp.innerHTML = html;
  if(window.lucide) lucide.createIcons();
}

function renderStep3() {
  let html = renderProgressBar();
  html += `
    <div class="quiz-question-container fade-in">
      <button class="quiz-back-btn" onclick="goBack(2)"><i data-lucide="arrow-left"></i> Back</button>
      <h3 class="quiz-q-title">${QUIZ_DATA.step3.question}</h3>
      <div class="quiz-options-grid">
        ${QUIZ_DATA.step3.options.map(opt => `
          <button class="quiz-opt-btn" onclick="handleAnswer(3, '${opt}')">${opt}</button>
        `).join('')}
      </div>
    </div>
  `;
  quizApp.innerHTML = html;
  if(window.lucide) lucide.createIcons();
}

function renderStep4() {
  let html = renderProgressBar();
  html += `
    <div class="quiz-question-container fade-in">
      <button class="quiz-back-btn" onclick="goBack(3)"><i data-lucide="arrow-left"></i> Back</button>
      <h3 class="quiz-q-title">${QUIZ_DATA.step4.question}</h3>
      <div class="quiz-options-grid">
        ${QUIZ_DATA.step4.options.map(opt => `
          <button class="quiz-opt-btn" onclick="handleAnswer(4, '${opt}')">${opt}</button>
        `).join('')}
      </div>
    </div>
  `;
  quizApp.innerHTML = html;
  if(window.lucide) lucide.createIcons();
}

function renderStep5() {
  let html = renderProgressBar();
  html += `
    <div class="quiz-question-container fade-in">
      <button class="quiz-back-btn" onclick="goBack(4)"><i data-lucide="arrow-left"></i> Back</button>
      <h3 class="quiz-q-title">${QUIZ_DATA.step5.question}</h3>
      <div class="quiz-options-col">
        ${QUIZ_DATA.step5.options.map(opt => `
          <button class="quiz-opt-btn" onclick="handleAnswer(5, '${opt}')">${opt}</button>
        `).join('')}
      </div>
    </div>
  `;
  quizApp.innerHTML = html;
  if(window.lucide) lucide.createIcons();
}

function showResult(isWelcomeBack = false) {
  let resultData;
  if (isWelcomeBack) {
    resultData = JSON.parse(localStorage.getItem(QUIZ_STORAGE_KEY));
  } else {
    resultData = {
      answers: userAnswers,
      result: generateResult(userAnswers),
      timestamp: new Date().toISOString()
    };
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(resultData));
  }

  const { diagnosis, treatment, sessions, cost, urgency } = resultData.result;
  const concern = resultData.answers[0];

  let urgencyColor = 'var(--primary)';
  if (urgency === 'Moderate') urgencyColor = '#f59e0b';
  if (urgency === 'Should see doctor soon') urgencyColor = '#ef4444';

  let html = `
    <div class="quiz-result-container fade-in">
      <div class="qr-header text-center" style="margin-bottom:var(--sp-6);">
        <div class="qr-icon"><i data-lucide="clipboard-check"></i></div>
        <h2 style="font-size:var(--text-2xl); margin-bottom:var(--sp-2);">Your Clinical Analysis</h2>
        <p style="color:var(--text-secondary);">Based on your input, here is Dr. Sharma's preliminary assessment.</p>
      </div>

      <div class="qr-card">
        <div class="qr-row">
          <div class="qr-label">Concern</div>
          <div class="qr-value"><strong>${concern}</strong> (${resultData.answers[1]})</div>
        </div>
        <div class="qr-row">
          <div class="qr-label">Diagnosis</div>
          <div class="qr-value">${diagnosis}</div>
        </div>
        <div class="qr-row">
          <div class="qr-label">Recommended Treatment</div>
          <div class="qr-value" style="color: var(--primary); font-weight: 700;">${treatment}</div>
        </div>
        <div class="qr-row">
          <div class="qr-label">Est. Sessions</div>
          <div class="qr-value">${sessions}</div>
        </div>
        <div class="qr-row">
          <div class="qr-label">Cost Range</div>
          <div class="qr-value">${cost}</div>
        </div>
        <div class="qr-row">
          <div class="qr-label">Urgency</div>
          <div class="qr-value"><span class="badge" style="background:${urgencyColor}; color:white;">${urgency}</span></div>
        </div>
      </div>

      <div class="qr-actions text-center" style="margin-top:var(--sp-8);">
        <p style="margin-bottom:var(--sp-4); font-size:var(--text-sm); color:var(--text-secondary);">Ready to get started? Discuss this exact plan with Dr. Sharma.</p>
        <div style="display:flex; gap: 16px; justify-content: center; flex-wrap:wrap;">
          <a href="booking.html" class="btn btn--primary">Book Consultation</a>
          <a href="https://wa.me/${QUIZ_WHATSAPP}?text=Hi! I just took the Skin Quiz. My concern is ${concern} and recommended treatment is ${treatment}. I'd like to book an appointment." target="_blank" class="btn btn--whatsapp"><i data-lucide="message-circle"></i> WhatsApp Us</a>
        </div>
        <button class="btn btn--outline" onclick="renderStep1()" style="border:none; text-decoration:underline; margin-top:var(--sp-4); background:transparent;">Retake Quiz</button>
      </div>
    </div>
  `;

  quizApp.innerHTML = html;
  if(window.lucide) lucide.createIcons();
}

function handleAnswer(step, answer) {
  userAnswers[step - 1] = answer;
  currentStep = step + 1;

  if (currentStep === 2) renderStep2();
  else if (currentStep === 3) renderStep3();
  else if (currentStep === 4) renderStep4();
  else if (currentStep === 5) renderStep5();
  else showResult(false);
}

function goBack(toStep) {
  currentStep = toStep;
  if (toStep === 1) renderStep1();
  else if (toStep === 2) renderStep2();
  else if (toStep === 3) renderStep3();
  else if (toStep === 4) renderStep4();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initQuiz);
} else {
  initQuiz();
}
