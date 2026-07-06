/**
 * Blog Builder — Core Logic
 * Handles block CRUD, drag-drop, import/export, localStorage drafts
 */

// ── STATE ──
let blocks = [];
let tags = [];
let dragSrcIndex = null;

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  initTagsInput();
  initHeroImage();
  loadExistingPostsList();
  renderBlocks();
  initAutoSlug();
  
  // Pre-fill author from CONFIG if available
  if (typeof CONFIG !== 'undefined') {
    document.getElementById('meta-author').value = CONFIG.doctorName || '';
    document.getElementById('meta-author-title').value = 'Senior Dermatologist, ' + (CONFIG.city || 'Mumbai');
  }
  
  // Set today's date
  document.getElementById('meta-date').valueAsDate = new Date();
});

// ── AUTO SLUG ──
function initAutoSlug() {
  document.getElementById('meta-title').addEventListener('input', e => {
    const slug = e.target.value.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .substring(0, 60);
    document.getElementById('meta-id').value = slug;
  });
}

// ── TAGS INPUT ──
function initTagsInput() {
  const container = document.getElementById('tags-container');
  const input = document.getElementById('tags-input');
  
  container.addEventListener('click', () => input.focus());
  
  input.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ',') && input.value.trim()) {
      e.preventDefault();
      addTag(input.value.trim().replace(',', ''));
      input.value = '';
    }
    if (e.key === 'Backspace' && !input.value && tags.length) {
      removeTag(tags.length - 1);
    }
  });
}

function addTag(text) {
  if (tags.includes(text)) return;
  tags.push(text);
  renderTags();
}

function removeTag(index) {
  tags.splice(index, 1);
  renderTags();
}

function renderTags() {
  const container = document.getElementById('tags-container');
  const input = document.getElementById('tags-input');
  container.querySelectorAll('.bb-tag').forEach(el => el.remove());
  
  tags.forEach((tag, i) => {
    const el = document.createElement('span');
    el.className = 'bb-tag';
    el.innerHTML = `${tag} <span class="bb-tag__remove" onclick="removeTag(${i})">×</span>`;
    container.insertBefore(el, input);
  });
}

// ── HERO IMAGE ──
function initHeroImage() {
  const preview = document.getElementById('hero-preview');
  const fileInput = document.getElementById('hero-file-input');
  
  preview.addEventListener('click', () => fileInput.click());
  
  preview.addEventListener('dragover', e => { e.preventDefault(); preview.style.borderColor = 'var(--bb-primary)'; });
  preview.addEventListener('dragleave', () => { preview.style.borderColor = ''; });
  preview.addEventListener('drop', e => {
    e.preventDefault();
    preview.style.borderColor = '';
    if (e.dataTransfer.files[0]) handleHeroFile(e.dataTransfer.files[0]);
  });
  
  fileInput.addEventListener('change', e => {
    if (e.target.files[0]) handleHeroFile(e.target.files[0]);
  });
}

function handleHeroFile(file) {
  if (!file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById('hero-url').value = e.target.result;
    updateHeroPreview();
  };
  reader.readAsDataURL(file);
}

function updateHeroPreview() {
  const url = document.getElementById('hero-url').value;
  const preview = document.getElementById('hero-preview');
  if (url) {
    preview.innerHTML = `<img src="${url}" alt="Hero"><div class="bb-hero-preview__overlay">Click or drop to change</div>`;
  } else {
    preview.innerHTML = '<span>📷 Click or drag image here</span>';
  }
}

// ── BLOCK MANAGEMENT ──
function addBlock(type) {
  const block = createBlockData(type);
  blocks.push(block);
  renderBlocks();
  scrollToBlock(blocks.length - 1);
  showToast('Block added', 'info');
}

function createBlockData(type) {
  const id = 'block-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5);
  switch(type) {
    case 'paragraph': return { id, type: 'paragraph', text: '' };
    case 'heading': return { id, type: 'heading', level: 2, text: '' };
    case 'list': return { id, type: 'list', style: 'bullet', items: [''] };
    case 'image': return { id, type: 'image', src: '', alt: '', caption: '' };
    case 'callout': return { id, type: 'callout', style: 'info', title: '', text: '' };
    case 'quote': return { id, type: 'quote', text: '', author: '' };
    case 'cta': return { id, type: 'cta', heading: '', text: '', buttonText: 'Book Consultation', buttonLink: 'booking.html' };
    case 'divider': return { id, type: 'divider' };
    default: return { id, type: 'paragraph', text: '' };
  }
}

function deleteBlock(index) {
  blocks.splice(index, 1);
  renderBlocks();
}

function moveBlock(index, direction) {
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= blocks.length) return;
  [blocks[index], blocks[newIndex]] = [blocks[newIndex], blocks[index]];
  renderBlocks();
}

function scrollToBlock(index) {
  setTimeout(() => {
    const el = document.querySelector(`[data-block-index="${index}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
}

// ── RENDER BLOCKS ──
function renderBlocks() {
  const container = document.getElementById('blocks-container');
  
  if (blocks.length === 0) {
    container.innerHTML = `
      <div class="bb-blocks-empty">
        <div class="bb-blocks-empty__icon">📝</div>
        <p>No content blocks yet</p>
        <p style="font-size:0.8rem;margin-top:8px;">Use the toolbar above to add content blocks</p>
      </div>`;
    return;
  }
  
  container.innerHTML = blocks.map((block, i) => renderBlock(block, i)).join('');
  
  // Attach drag events
  container.querySelectorAll('.bb-block').forEach((el, i) => {
    el.addEventListener('dragstart', e => { dragSrcIndex = i; el.classList.add('dragging'); });
    el.addEventListener('dragend', () => { el.classList.remove('dragging'); dragSrcIndex = null; });
    el.addEventListener('dragover', e => { e.preventDefault(); el.classList.add('drag-over'); });
    el.addEventListener('dragleave', () => el.classList.remove('drag-over'));
    el.addEventListener('drop', e => {
      e.preventDefault();
      el.classList.remove('drag-over');
      if (dragSrcIndex !== null && dragSrcIndex !== i) {
        const moved = blocks.splice(dragSrcIndex, 1)[0];
        blocks.splice(i, 0, moved);
        renderBlocks();
      }
    });
  });
}

function renderBlock(block, index) {
  const typeLabel = block.type.charAt(0).toUpperCase() + block.type.slice(1);
  const badgeClass = block.type;
  
  return `
    <div class="bb-block" draggable="true" data-block-index="${index}">
      <div class="bb-block__header">
        <span class="bb-block__drag">⠿</span>
        <span class="bb-block__type-badge ${badgeClass}">${typeLabel}</span>
        <span class="bb-block__spacer"></span>
        <div class="bb-block__move-btns">
          <button class="bb-block__move-btn" onclick="moveBlock(${index},-1)" title="Move up">▲</button>
          <button class="bb-block__move-btn" onclick="moveBlock(${index},1)" title="Move down">▼</button>
        </div>
        <button class="bb-block__delete" onclick="deleteBlock(${index})" title="Delete">🗑</button>
      </div>
      <div class="bb-block__body">
        ${renderBlockBody(block, index)}
      </div>
    </div>`;
}

function renderBlockBody(block, index) {
  switch(block.type) {
    case 'paragraph':
      return `<textarea class="bb-textarea" placeholder="Write your paragraph..." 
                oninput="blocks[${index}].text=this.value" rows="3">${esc(block.text)}</textarea>`;
    
    case 'heading':
      return `
        <div class="bb-heading-levels">
          <button class="bb-heading-level-btn ${block.level===2?'active':''}" onclick="blocks[${index}].level=2;renderBlocks()">H2</button>
          <button class="bb-heading-level-btn ${block.level===3?'active':''}" onclick="blocks[${index}].level=3;renderBlocks()">H3</button>
        </div>
        <input class="bb-input" placeholder="Heading text..." value="${esc(block.text)}" 
               oninput="blocks[${index}].text=this.value">`;
    
    case 'list':
      return `
        <div class="bb-heading-levels" style="margin-bottom:10px;">
          <button class="bb-heading-level-btn ${block.style==='bullet'?'active':''}" onclick="blocks[${index}].style='bullet';renderBlocks()">• Bullet</button>
          <button class="bb-heading-level-btn ${block.style==='numbered'?'active':''}" onclick="blocks[${index}].style='numbered';renderBlocks()">1. Numbered</button>
        </div>
        <div class="bb-list-items">
          ${block.items.map((item, j) => `
            <div class="bb-list-item">
              <input class="bb-input" value="${esc(item)}" placeholder="List item..." 
                     oninput="blocks[${index}].items[${j}]=this.value">
              <button class="bb-list-item__remove" onclick="blocks[${index}].items.splice(${j},1);renderBlocks()">×</button>
            </div>`).join('')}
        </div>
        <button class="bb-add-list-item" onclick="blocks[${index}].items.push('');renderBlocks()">+ Add item</button>`;
    
    case 'image':
      return `
        ${block.src ? `<img src="${esc(block.src)}" class="bb-img-preview" alt="">` : ''}
        <div class="bb-img-upload-zone" onclick="document.getElementById('img-file-${index}').click()"
             ondragover="event.preventDefault();this.classList.add('dragover')"
             ondragleave="this.classList.remove('dragover')"
             ondrop="event.preventDefault();this.classList.remove('dragover');handleBlockImage(${index},event.dataTransfer.files[0])">
          📷 Click to upload or drag image here
        </div>
        <input type="file" id="img-file-${index}" accept="image/*" style="display:none" 
               onchange="handleBlockImage(${index},this.files[0])">
        <input class="bb-input" placeholder="Or paste image URL..." value="${block.src && !block.src.startsWith('data:') ? esc(block.src) : ''}" 
               oninput="blocks[${index}].src=this.value;renderBlocks()">
        <input class="bb-input" placeholder="Alt text (for SEO)..." value="${esc(block.alt)}" 
               oninput="blocks[${index}].alt=this.value">
        <input class="bb-input" placeholder="Caption (optional)..." value="${esc(block.caption)}" 
               oninput="blocks[${index}].caption=this.value">`;
    
    case 'callout':
      return `
        <div class="bb-callout-types">
          <button class="bb-callout-type-btn ${block.style==='info'?'active-info':''}" onclick="blocks[${index}].style='info';renderBlocks()">ℹ Info</button>
          <button class="bb-callout-type-btn ${block.style==='warning'?'active-warning':''}" onclick="blocks[${index}].style='warning';renderBlocks()">⚠ Warning</button>
          <button class="bb-callout-type-btn ${block.style==='tip'?'active-tip':''}" onclick="blocks[${index}].style='tip';renderBlocks()">💡 Tip</button>
        </div>
        <input class="bb-input" placeholder="Callout title..." value="${esc(block.title)}" 
               oninput="blocks[${index}].title=this.value">
        <textarea class="bb-textarea" placeholder="Callout content..." rows="2"
                  oninput="blocks[${index}].text=this.value">${esc(block.text)}</textarea>`;
    
    case 'quote':
      return `
        <textarea class="bb-textarea" placeholder="Quote text..." rows="2"
                  oninput="blocks[${index}].text=this.value">${esc(block.text)}</textarea>
        <input class="bb-input" placeholder="Attribution (e.g. Dr. Sharma)" value="${esc(block.author||'')}" 
               oninput="blocks[${index}].author=this.value">`;
    
    case 'cta':
      return `
        <input class="bb-input" placeholder="CTA heading..." value="${esc(block.heading)}" 
               oninput="blocks[${index}].heading=this.value">
        <textarea class="bb-textarea" placeholder="CTA description..." rows="2"
                  oninput="blocks[${index}].text=this.value">${esc(block.text)}</textarea>
        <input class="bb-input" placeholder="Button text" value="${esc(block.buttonText)}" 
               oninput="blocks[${index}].buttonText=this.value">
        <input class="bb-input" placeholder="Button link (e.g. booking.html)" value="${esc(block.buttonLink)}" 
               oninput="blocks[${index}].buttonLink=this.value">`;
    
    case 'divider':
      return '<div class="bb-divider-preview"></div><p style="color:var(--bb-text-dim);font-size:0.8rem;text-align:center;">Horizontal divider</p>';
    
    default: return '';
  }
}

// ── IMAGE HANDLING ──
function handleBlockImage(index, file) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = e => {
    blocks[index].src = e.target.result;
    renderBlocks();
  };
  reader.readAsDataURL(file);
}

// ── HELPERS ──
function esc(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ── EXPORT ──
function getPostJSON() {
  const title = document.getElementById('meta-title').value;
  if (!title) { showToast('Title is required!', 'error'); return null; }
  
  const dateInput = document.getElementById('meta-date').value;
  const dateObj = new Date(dateInput);
  const formattedDate = dateObj.toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' });
  
  const content = blocks.map(b => {
    const clean = { type: b.type };
    switch(b.type) {
      case 'paragraph': clean.text = b.text; break;
      case 'heading': clean.level = b.level; clean.text = b.text; break;
      case 'list': clean.style = b.style; clean.items = b.items.filter(i => i.trim()); break;
      case 'image': clean.src = b.src; clean.alt = b.alt; clean.caption = b.caption; break;
      case 'callout': clean.style = b.style; clean.title = b.title; clean.text = b.text; break;
      case 'quote': clean.text = b.text; if(b.author) clean.author = b.author; break;
      case 'cta': clean.heading = b.heading; clean.text = b.text; clean.buttonText = b.buttonText; clean.buttonLink = b.buttonLink; break;
      case 'divider': break;
    }
    return clean;
  });
  
  // Gather related posts
  const relatedPosts = [];
  document.querySelectorAll('.bb-related-item input:checked').forEach(cb => relatedPosts.push(cb.value));
  
  const wordCount = blocks.reduce((sum, b) => {
    if (b.text) sum += b.text.split(/\s+/).length;
    if (b.items) b.items.forEach(i => sum += i.split(/\s+/).length);
    return sum;
  }, 0);
  const readMin = Math.max(1, Math.ceil(wordCount / 200));
  
  return {
    id: document.getElementById('meta-id').value || title.toLowerCase().replace(/[^a-z0-9]+/g,'-'),
    title,
    category: document.getElementById('meta-category').value,
    tags,
    author: document.getElementById('meta-author').value,
    authorTitle: document.getElementById('meta-author-title').value,
    date: formattedDate,
    dateISO: dateInput,
    readTime: `${readMin} min read`,
    metaTitle: document.getElementById('meta-seo-title').value || title,
    metaDescription: document.getElementById('meta-excerpt').value,
    heroImage: document.getElementById('hero-url').value,
    heroImageAlt: document.getElementById('hero-alt').value,
    excerpt: document.getElementById('meta-excerpt').value,
    content,
    relatedPosts,
    cta: {
      heading: "Ready to take the next step?",
      subtext: "Book an appointment with Mumbai's leading dermatologist today.",
      buttonText: "Book Now",
      buttonLink: "booking.html",
      whatsappText: "Chat on WhatsApp"
    }
  };
}

function exportJSON() {
  const post = getPostJSON();
  if (!post) return;
  const blob = new Blob([JSON.stringify(post, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = post.id + '.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Post JSON downloaded!', 'success');
}

function copyJSON() {
  const post = getPostJSON();
  if (!post) return;
  navigator.clipboard.writeText(JSON.stringify(post, null, 2)).then(() => {
    showToast('JSON copied to clipboard!', 'success');
  }).catch(() => showToast('Failed to copy', 'error'));
}

function exportAll() {
  const post = getPostJSON();
  if (!post) return;
  
  let allPosts = [];
  if (typeof BLOG_POSTS !== 'undefined') {
    allPosts = JSON.parse(JSON.stringify(BLOG_POSTS));
    const existingIdx = allPosts.findIndex(p => p.id === post.id);
    if (existingIdx !== -1) {
      allPosts[existingIdx] = post;
    } else {
      allPosts.unshift(post);
    }
  } else {
    allPosts = [post];
  }
  
  const blob = new Blob([JSON.stringify(allPosts, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'blogs.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Full blogs.json downloaded!', 'success');
}

// ── LOAD EXISTING POST ──
function loadExistingPostsList() {
  const select = document.getElementById('existing-posts-select');
  if (!select) return;
  
  if (typeof BLOG_POSTS === 'undefined' || !BLOG_POSTS.length) {
    select.innerHTML = '<option value="">No existing posts found</option>';
    return;
  }
  
  select.innerHTML = '<option value="">— Select a post to edit —</option>';
  BLOG_POSTS.forEach(p => {
    select.innerHTML += `<option value="${p.id}">${p.title}</option>`;
  });
}

function loadExistingPost() {
  const select = document.getElementById('existing-posts-select');
  const postId = select.value;
  if (!postId) return;
  
  const post = BLOG_POSTS.find(p => p.id === postId);
  if (!post) return;
  
  document.getElementById('meta-title').value = post.title || '';
  document.getElementById('meta-id').value = post.id || '';
  document.getElementById('meta-category').value = post.category || 'Skin';
  document.getElementById('meta-author').value = post.author || '';
  document.getElementById('meta-author-title').value = post.authorTitle || '';
  document.getElementById('meta-excerpt').value = post.excerpt || '';
  document.getElementById('meta-seo-title').value = post.metaTitle || '';
  document.getElementById('hero-url').value = post.heroImage || '';
  document.getElementById('hero-alt').value = post.heroImageAlt || '';
  
  if (post.dateISO) document.getElementById('meta-date').value = post.dateISO;
  
  tags = post.tags ? [...post.tags] : [];
  renderTags();
  
  updateHeroPreview();
  
  // Load content blocks
  blocks = (post.content || []).map(b => ({
    id: 'block-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
    ...b
  }));
  renderBlocks();
  
  // Check related posts
  if (post.relatedPosts) {
    setTimeout(() => {
      document.querySelectorAll('.bb-related-item input').forEach(cb => {
        cb.checked = post.relatedPosts.includes(cb.value);
      });
    }, 100);
  }
  
  showToast('Post loaded for editing!', 'success');
}

// ── DRAFTS ──
function saveDraft() {
  const post = getPostJSON();
  if (!post) return;
  localStorage.setItem('bb-draft', JSON.stringify({ post, blocks, tags }));
  showToast('Draft saved!', 'success');
}

function loadDraft() {
  const raw = localStorage.getItem('bb-draft');
  if (!raw) { showToast('No draft found', 'error'); return; }
  
  const data = JSON.parse(raw);
  const post = data.post;
  
  document.getElementById('meta-title').value = post.title || '';
  document.getElementById('meta-id').value = post.id || '';
  document.getElementById('meta-category').value = post.category || 'Skin';
  document.getElementById('meta-author').value = post.author || '';
  document.getElementById('meta-author-title').value = post.authorTitle || '';
  document.getElementById('meta-excerpt').value = post.excerpt || '';
  document.getElementById('meta-seo-title').value = post.metaTitle || '';
  document.getElementById('hero-url').value = post.heroImage || '';
  document.getElementById('hero-alt').value = post.heroImageAlt || '';
  if (post.dateISO) document.getElementById('meta-date').value = post.dateISO;
  
  tags = data.tags || [];
  renderTags();
  updateHeroPreview();
  
  blocks = data.blocks || [];
  renderBlocks();
  
  showToast('Draft loaded!', 'success');
}

function clearAll() {
  if (!confirm('Clear all content? This cannot be undone.')) return;
  blocks = [];
  tags = [];
  document.querySelectorAll('.bb-input, .bb-textarea').forEach(el => el.value = '');
  document.getElementById('hero-preview').innerHTML = '<span>📷 Click or drag image here</span>';
  renderBlocks();
  renderTags();
  showToast('All cleared', 'info');
}

// ── TOAST ──
function showToast(message, type = 'info') {
  const existing = document.querySelector('.bb-toast');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = `bb-toast bb-toast--${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}
