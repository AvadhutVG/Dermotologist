/**
 * FREE ASSESSMENT FEATURE
 * Injects a floating button and multi-step modal into the page.
 */

(function() {
  // Load CSS dynamically if not present
  if (!document.querySelector('link[href*="assessment.css"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'css/assessment.css'; // Path assumes calling from root index.html, adjust if needed in subfolders
    document.head.appendChild(link);
  }

  // Inject HTML into body
  const assessmentHTML = `
    <div id="assessment-widget">
      <button id="assessment-float-btn" class="assessment-float-btn">
        <span class="icon">📸</span> Get Free Assessment
      </button>
      
      <div id="assessment-modal" class="assessment-modal">
        <div class="assessment-modal-content">
          <div class="assessment-modal-header">
            <h3>Free Photo Assessment</h3>
            <button id="assessment-close" class="assessment-close">&times;</button>
          </div>
          
          <div class="assessment-progress">
            <div class="assessment-progress-bar-bg">
              <div class="assessment-progress-bar" id="assessment-progress-bar"></div>
            </div>
            <div class="assessment-progress-text" id="assessment-progress-text">Step 1 of 4</div>
          </div>
          
          <form id="assessment-form" enctype="multipart/form-data">
            <!-- Step 1: Personal Info -->
            <div class="assessment-step active" id="assessment-step-1">
              <h4>1. Personal Information</h4>
              <div class="form-group">
                <label>Name *</label>
                <input type="text" id="ass-name" name="name" required>
              </div>
              <div class="form-group-row">
                <div class="form-group">
                  <label>Age *</label>
                  <input type="number" id="ass-age" name="age" required min="1" max="120">
                </div>
                <div class="form-group">
                  <label>Phone *</label>
                  <input type="tel" id="ass-phone" name="phone" required pattern="[0-9]{10}" placeholder="10 digit number">
                </div>
              </div>
              <div class="form-group">
                <label>Email *</label>
                <input type="email" id="ass-email" name="email" required>
              </div>
              <div class="form-group">
                <label>Area in Mumbai *</label>
                <select id="ass-area" name="area" required>
                  <option value="">Select Area</option>
                  <option value="Andheri">Andheri</option>
                  <option value="Bandra">Bandra</option>
                  <option value="Borivali">Borivali</option>
                  <option value="Colaba">Colaba</option>
                  <option value="Dadar">Dadar</option>
                  <option value="Goregaon">Goregaon</option>
                  <option value="Juhu">Juhu</option>
                  <option value="Kandivali">Kandivali</option>
                  <option value="Malad">Malad</option>
                  <option value="Powai">Powai</option>
                  <option value="South Mumbai">South Mumbai</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div class="assessment-actions">
                <div style="flex:1"></div>
                <button type="button" class="btn btn--primary next-step" data-step="2">Next Step &rarr;</button>
              </div>
            </div>

            <!-- Step 2: Concern Details -->
            <div class="assessment-step" id="assessment-step-2">
              <h4>2. Condition Details</h4>
              <div class="form-group">
                <label>Main Concern *</label>
                <select id="ass-concern" name="concern" required>
                  <option value="">Select Concern</option>
                  <option value="Acne/Pimples">Acne/Pimples</option>
                  <option value="Hair Loss/Thinning">Hair Loss/Thinning</option>
                  <option value="Pigmentation/Dark Spots">Pigmentation/Dark Spots</option>
                  <option value="Anti-Ageing/Wrinkles">Anti-Ageing/Wrinkles</option>
                  <option value="Laser Hair Removal">Laser Hair Removal</option>
                  <option value="Scarring">Scarring</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div class="form-group">
                <label>How long have you had this? *</label>
                <select id="ass-duration" name="duration" required>
                  <option value="">Select Duration</option>
                  <option value="Less than 1 month">Less than 1 month</option>
                  <option value="1-6 months">1-6 months</option>
                  <option value="Over 6 months">Over 6 months</option>
                  <option value="Years">Years</option>
                </select>
              </div>
              <div class="form-group">
                <label>Tried treatments before? *</label>
                <div class="radio-group">
                  <label><input type="radio" name="ass-tried" value="Yes" required> Yes</label>
                  <label><input type="radio" name="ass-tried" value="No"> No</label>
                </div>
              </div>
              <div class="form-group">
                <label>Current medications (if any)</label>
                <textarea id="ass-meds" name="medications" rows="2" placeholder="List any creams, pills, or supplements"></textarea>
              </div>
              <div class="assessment-actions">
                <button type="button" class="btn btn--outline prev-step" data-step="1">&larr; Back</button>
                <button type="button" class="btn btn--primary next-step" data-step="3">Next Step &rarr;</button>
              </div>
            </div>

            <!-- Step 3: Photo Upload -->
            <div class="assessment-step" id="assessment-step-3">
              <h4>3. Upload Photos (Optional but recommended)</h4>
              <p class="assessment-note"><i data-lucide="lock" style="width:14px; height:14px;"></i> Your photos are strictly confidential and only seen by Dr. Sharma.</p>
              
              <div class="upload-area" id="ass-upload-area">
                <input type="file" id="ass-photos" name="photos" accept="image/jpeg, image/png, image/jpg" multiple capture="environment" style="display:none;">
                <div class="upload-prompt" id="ass-upload-prompt">
                  <i data-lucide="camera" style="width:32px; height:32px; margin-bottom:8px; color:var(--primary);"></i>
                  <p>Tap to take a photo or upload</p>
                  <span class="upload-limits">Max 3 photos (JPG/PNG, up to 5MB each)</span>
                </div>
                <div class="upload-preview" id="ass-preview-container"></div>
              </div>
              <p id="ass-upload-error" class="error-msg"></p>

              <div class="assessment-actions">
                <button type="button" class="btn btn--outline prev-step" data-step="2">&larr; Back</button>
                <button type="button" class="btn btn--primary next-step" data-step="4">Review & Submit &rarr;</button>
              </div>
            </div>

            <!-- Step 4: Confirmation & Submit -->
            <div class="assessment-step" id="assessment-step-4">
              <h4>4. Review Your Request</h4>
              <div class="assessment-summary" id="ass-summary">
                <!-- Injected by JS -->
              </div>
              <p class="assessment-promise">Dr. Sharma's team will WhatsApp you within 2 hours during clinic hours with your preliminary assessment.</p>
              
              <div class="assessment-actions">
                <button type="button" class="btn btn--outline prev-step" data-step="3">&larr; Back</button>
                <button type="submit" class="btn btn--primary" id="ass-submit-btn">Submit Request</button>
              </div>
              <div style="text-align:center; margin-top:16px;">
                <p style="font-size:12px; color:var(--text-muted); margin-bottom:8px;">Or if you prefer not to wait:</p>
                <button type="button" class="btn btn--whatsapp" style="width:100%;" id="ass-wa-backup"><i data-lucide="message-circle"></i> Chat on WhatsApp instead</button>
              </div>
            </div>

            <!-- Success Step -->
            <div class="assessment-step" id="assessment-step-success">
              <div class="success-icon"><i data-lucide="check-circle" style="width:48px;height:48px;"></i></div>
              <h4>Assessment Submitted Successfully!</h4>
              <p>Thank you. We have received your details and photos. Our team is reviewing them and will reach out to you via WhatsApp shortly.</p>
              <button type="button" class="btn btn--primary assessment-close-final" style="width:100%; margin-top:16px;">Close Window</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', assessmentHTML);
  if (window.lucide) {
    lucide.createIcons();
  }

  // DOM Elements
  const floatBtn = document.getElementById('assessment-float-btn');
  const modal = document.getElementById('assessment-modal');
  const closeBtn = document.getElementById('assessment-close');
  const finalCloseBtn = document.querySelector('.assessment-close-final');
  const form = document.getElementById('assessment-form');
  const nextBtns = document.querySelectorAll('.next-step');
  const prevBtns = document.querySelectorAll('.prev-step');
  const progressBar = document.getElementById('assessment-progress-bar');
  const progressText = document.getElementById('assessment-progress-text');
  
  // File Upload Elements
  const uploadArea = document.getElementById('ass-upload-area');
  const fileInput = document.getElementById('ass-photos');
  const previewContainer = document.getElementById('ass-preview-container');
  const uploadError = document.getElementById('ass-upload-error');
  
  let currentStep = 1;
  let selectedFiles = [];

  // Modal Open/Close
  function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  floatBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  finalCloseBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Navigation Logic
  function validateStep(step) {
    const stepEl = document.getElementById(`assessment-step-${step}`);
    const inputs = stepEl.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;

    // Remove existing red borders
    inputs.forEach(input => input.style.borderColor = '');

    if (step === 2) {
      // Radio group validation
      const triedRadios = document.querySelectorAll('input[name="ass-tried"]');
      let radioChecked = false;
      triedRadios.forEach(r => { if(r.checked) radioChecked = true; });
      if (!radioChecked) isValid = false;
    }

    inputs.forEach(input => {
      if (!input.checkValidity()) {
        isValid = false;
        input.style.borderColor = '#ef4444';
        input.reportValidity();
      }
    });

    return isValid;
  }

  function goToStep(step) {
    document.querySelectorAll('.assessment-step').forEach(el => el.classList.remove('active'));
    document.getElementById(`assessment-step-${step}`).classList.add('active');
    
    // Update progress
    progressBar.style.width = `${(step / 4) * 100}%`;
    progressText.innerText = `Step ${step} of 4`;
    
    if (step === 4) {
      generateSummary();
    }
  }

  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetStep = parseInt(btn.getAttribute('data-step'));
      if (validateStep(currentStep)) {
        currentStep = targetStep;
        goToStep(currentStep);
      }
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentStep = parseInt(btn.getAttribute('data-step'));
      goToStep(currentStep);
    });
  });

  // File Upload Logic
  uploadArea.addEventListener('click', (e) => {
    if (e.target.closest('.preview-remove')) return;
    fileInput.click();
  });

  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
  });

  uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
  });

  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
  });

  fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
    // Reset value to allow selecting same file if removed
    fileInput.value = '';
  });

  function handleFiles(files) {
    uploadError.style.display = 'none';
    const newFiles = Array.from(files);
    
    let validFiles = [];
    let errorMsg = '';

    newFiles.forEach(file => {
      if (!file.type.match('image/(jpeg|png|jpg)')) {
        errorMsg = 'Only JPG and PNG images are allowed.';
      } else if (file.size > 5 * 1024 * 1024) { // 5MB
        errorMsg = `File ${file.name} is too large (Max 5MB).`;
      } else if (selectedFiles.length + validFiles.length >= 3) {
        errorMsg = 'Maximum 3 photos allowed.';
      } else {
        validFiles.push(file);
      }
    });

    if (errorMsg) {
      uploadError.innerText = errorMsg;
      uploadError.style.display = 'block';
    }

    validFiles.forEach(file => {
      selectedFiles.push(file);
      renderThumbnail(file, selectedFiles.length - 1);
    });
  }

  function renderThumbnail(file, index) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const div = document.createElement('div');
      div.className = 'preview-item';
      div.innerHTML = `
        <img src="${e.target.result}" class="preview-thumb">
        <button type="button" class="preview-remove" data-index="${index}">&times;</button>
      `;
      previewContainer.appendChild(div);
      
      div.querySelector('.preview-remove').addEventListener('click', function(e) {
        e.stopPropagation(); // prevent clicking uploadArea
        const idx = parseInt(this.getAttribute('data-index'));
        selectedFiles.splice(idx, 1);
        reRenderThumbnails();
      });
    };
    reader.readAsDataURL(file);
  }

  function reRenderThumbnails() {
    previewContainer.innerHTML = '';
    selectedFiles.forEach((file, idx) => renderThumbnail(file, idx));
  }

  // Summary Generation
  function generateSummary() {
    const name = document.getElementById('ass-name').value;
    const concern = document.getElementById('ass-concern').value;
    const duration = document.getElementById('ass-duration').value;
    const area = document.getElementById('ass-area').value;
    
    document.getElementById('ass-summary').innerHTML = `
      <div class="summary-row"><div class="summary-label">Name:</div><div class="summary-value">${name}</div></div>
      <div class="summary-row"><div class="summary-label">Concern:</div><div class="summary-value"><strong>${concern}</strong></div></div>
      <div class="summary-row"><div class="summary-label">Duration:</div><div class="summary-value">${duration}</div></div>
      <div class="summary-row"><div class="summary-label">Area:</div><div class="summary-value">${area}</div></div>
      <div class="summary-row"><div class="summary-label">Photos Attached:</div><div class="summary-value">${selectedFiles.length}</div></div>
    `;

    // Update WhatsApp backup link
    const phone = '919876543210';
    const waText = `Hi Dr. Sharma's clinic. I'm ${name} from ${area}. I need an assessment for ${concern} (Duration: ${duration}).`;
    document.getElementById('ass-wa-backup').onclick = () => {
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(waText)}`, '_blank');
    };
  }

  // Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate Submission
    const submitBtn = document.getElementById('ass-submit-btn');
    const originalText = submitBtn.innerText;
    submitBtn.innerText = 'Sending...';
    submitBtn.disabled = true;

    // Use FormData for file support
    const formData = new FormData(form);
    selectedFiles.forEach((file, index) => {
      formData.append(`photo_${index}`, file);
    });

    // Simulated Fetch to Formspree
    /*
    fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    }).then(...)
    */

    setTimeout(() => {
      // Success state
      document.querySelectorAll('.assessment-step').forEach(el => el.classList.remove('active'));
      document.getElementById('assessment-step-success').classList.add('active');
      document.querySelector('.assessment-progress').style.display = 'none';
      
      submitBtn.innerText = originalText;
      submitBtn.disabled = false;
      
      // Reset form on background
      form.reset();
      selectedFiles = [];
      previewContainer.innerHTML = '';
    }, 1500);
  });

})();
