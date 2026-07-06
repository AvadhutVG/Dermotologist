/**
 * Bulk fix script: Replaces all hardcoded values in HTML files
 * with data-config attributes that pull from config.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;

const files = [
  'index.html',
  'services.html',
  'doctor.html',
  'gallery.html',
  'booking.html',
  'blog.html',
  'blog-post.html',
  'privacy.html',
  '404.html'
];

let totalChanges = 0;

files.forEach(file => {
  const filePath = path.join(ROOT, file);
  if (!fs.existsSync(filePath)) {
    console.log(`[SKIP] ${file} — not found`);
    return;
  }

  let html = fs.readFileSync(filePath, 'utf8');
  const originalHtml = html;
  let fileChanges = 0;

  // ═══════════════════════════════════════════
  // FIX 1: Simple WhatsApp links (no custom text)
  // Pattern: href="https://wa.me/919876543210" without ?text=
  // Add data-config-href="whatsapp" if not already present
  // ═══════════════════════════════════════════
  
  // Navbar WA button (no ?text parameter) — replace href and add data-config-href
  html = html.replace(
    /href="https:\/\/wa\.me\/919876543210"([^>]*?)(?!data-config-href)/g,
    (match, rest) => {
      if (rest.includes('data-config-href')) return match; // skip if already has it
      fileChanges++;
      return `href="#" data-config-href="whatsapp"${rest}`;
    }
  );

  // ═══════════════════════════════════════════
  // FIX 2: WhatsApp links WITH custom text
  // Pattern: href="https://wa.me/919876543210?text=..."
  // Replace with href="#" data-config-href="whatsapp" data-wa-text="..."
  // ═══════════════════════════════════════════
  html = html.replace(
    /href="https:\/\/wa\.me\/919876543210\?text=([^"]*)"/g,
    (match, encodedText) => {
      fileChanges++;
      const decodedText = decodeURIComponent(encodedText);
      return `href="#" data-config-href="whatsapp" data-wa-text="${decodedText}"`;
    }
  );

  // ═══════════════════════════════════════════
  // FIX 3: Hardcoded phone text "+91 98765 43210" in footers
  // Wrap in span with data-config-text="phone"
  // ═══════════════════════════════════════════
  // Footer phone (li > icon + text pattern)
  html = html.replace(
    /(<li><i data-lucide="phone"><\/i>\s*)\+91 98765 43210(<\/li>)/g,
    (match, prefix, suffix) => {
      fileChanges++;
      return `${prefix}<span data-config-text="phone">+91 98765 43210</span>${suffix}`;
    }
  );

  // ═══════════════════════════════════════════
  // FIX 4: Hardcoded email "hello@drmeerasharma.in" in footers
  // Replace with correct email wrapped in data-config-text
  // ═══════════════════════════════════════════
  html = html.replace(
    /(<li><i data-lucide="mail"><\/i>\s*)hello@drmeerasharma\.in(<\/li>)/g,
    (match, prefix, suffix) => {
      fileChanges++;
      return `${prefix}<span data-config-text="email">hello@drmeera.in</span>${suffix}`;
    }
  );

  // ═══════════════════════════════════════════
  // FIX 5: Hardcoded tel: links with old number
  // ═══════════════════════════════════════════
  html = html.replace(
    /href="tel:\+919876543210"/g,
    (match) => {
      fileChanges++;
      return `href="#" data-config-href="phone"`;
    }
  );

  // Phone text in sidebar/contact links
  html = html.replace(
    />(\s*)\+91 98765 43210(<\/a>)/g,
    (match, ws, suffix) => {
      if (match.includes('data-config-text')) return match;
      fileChanges++;
      return `>${ws}<span data-config-text="phone">+91 98765 43210</span>${suffix}`;
    }
  );

  // ═══════════════════════════════════════════
  // FIX 6: Hardcoded Calendly URL in data-url attribute
  // Replace with data-config-calendly attribute
  // ═══════════════════════════════════════════
  html = html.replace(
    /data-url="https:\/\/calendly\.com\/avadhut-gore24-calendy-sakec\/30min\?hide_gdpr_banner=1"/g,
    (match) => {
      fileChanges++;
      return `data-url="" data-config-calendly`;
    }
  );

  // ═══════════════════════════════════════════
  // FIX 7: Hardcoded Instagram link on index.html
  // ═══════════════════════════════════════════
  html = html.replace(
    /href="https:\/\/instagram\.com\/placeholder"(?!\s*data-config-href)/g,
    (match) => {
      fileChanges++;
      return `href="#" data-config-href="instagram"`;
    }
  );

  // ═══════════════════════════════════════════
  // FIX 8: Footer "Dr. Meera Sharma" h3 — add data-config-text
  // Only in footer context (inside <footer>)
  // ═══════════════════════════════════════════
  // We'll handle this separately since footer h3 is tricky

  // ═══════════════════════════════════════════
  // FIX 9: Privacy page inline contact info
  // ═══════════════════════════════════════════
  if (file === 'privacy.html') {
    html = html.replace(
      /href="mailto:hello@drmeera\.in"([^>]*)>hello@drmeera\.in/g,
      (match, attrs) => {
        fileChanges++;
        return `href="#" data-config-href="email"${attrs}><span data-config-text="email">hello@drmeera.in</span>`;
      }
    );
  }

  // Write back if changes were made
  if (html !== originalHtml) {
    fs.writeFileSync(filePath, html, 'utf8');
    console.log(`[FIXED] ${file} — ${fileChanges} changes`);
    totalChanges += fileChanges;
  } else {
    console.log(`[OK] ${file} — no changes needed`);
  }
});

console.log(`\nTotal changes: ${totalChanges}`);
