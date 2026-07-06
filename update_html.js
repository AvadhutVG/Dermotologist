const fs = require('fs');
const path = require('path');
const dir = '.';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  let originalContent = content;

  // Add scripts to head
  if (!content.includes('js/config.js')) {
    content = content.replace('</head>', '  <script src=\"js/config.js\"></script>\n  <script src=\"js/populate-config.js\" defer></script>\n</head>');
  }

  // Navbar logo
  content = content.replace(/class=\"navbar__logo\">Dr\. Meera Sharma<\/a>/g, 'class=\"navbar__logo\" data-config-text=\"clinicName\">Dr. Meera Sharma</a>');

  // Whatsapp links
  content = content.replace(/<a href=\"https:\/\/wa\.me\/[^\"]+\"([^>]*)>(.*?)WhatsApp Us<\/a>/g, '<a href=\"https://wa.me/919876543210\"$1 data-config-href=\"whatsapp\">$2WhatsApp Us</a>');
  content = content.replace(/class=\"floating-wa\"([^>]*)>/g, 'class=\"floating-wa\"$1 data-config-href=\"whatsapp\">');
  content = content.replace(/<a href=\"https:\/\/wa\.me\/([^\"]+)\?text=([^\"]+)\"([^>]*)>([^<]+)<\/a>/g, (match, p1, p2, p3, p4) => {
    return `<a href="https://wa.me/${p1}?text=${p2}"${p3} data-config-href="whatsapp" data-wa-text="${decodeURIComponent(p2)}">${p4}</a>`;
  });

  // Doctor name
  content = content.replace(/<h2 class=\"section-title\">Dr\. Meera Sharma<\/h2>/g, '<h2 class=\"section-title\" data-config-text=\"doctorName\">Dr. Meera Sharma</h2>');
  
  // Footer clinic name
  content = content.replace("<h3>Dr. Meera Sharma</h3>\\n          <p>Mumbai\\'s Most Trusted Skin Specialist</p>", `<h3 data-config-text="clinicName">Dr. Meera Sharma</h3>\n          <p data-config-text="tagline">Mumbai's Most Trusted Skin Specialist</p>`);


  // Address
  content = content.replace(/<p>123, Linking Road, Bandra West, Mumbai 400050<\/p>/g, '<p data-config-text=\"address\">123, Linking Road, Bandra West, Mumbai 400050</p>');

  // Phone
  content = content.replace(/<a href=\"tel:\+919876543210\" style=\"color: inherit;\">\+91 98765 43210<\/a>/g, '<a href=\"tel:+919876543210\" style=\"color: inherit;\" data-config-href=\"phone\" data-config-text=\"phone\">+91 98765 43210</a>');

  // Email
  content = content.replace(/<a href=\"mailto:hello@drmeera\.in\" style=\"color: inherit;\">hello@drmeera\.in<\/a>/g, '<a href=\"mailto:hello@drmeera.in\" style=\"color: inherit;\" data-config-href=\"email\" data-config-text=\"email\">hello@drmeera.in</a>');

  // Social links
  content = content.replace(/aria-label=\"Instagram\">/g, 'aria-label=\"Instagram\" data-config-href=\"instagram\">');
  content = content.replace(/aria-label=\"Facebook\">/g, 'aria-label=\"Facebook\" data-config-href=\"facebook\">');
  content = content.replace(/aria-label=\"YouTube\">/g, 'aria-label=\"YouTube\" data-config-href=\"youtube\">');

  // Footer map pin
  content = content.replace(/<li><i data-lucide=\"map-pin\"><\/i> Bandra West, Mumbai<\/li>/g, '<li><i data-lucide=\"map-pin\"></i> <span data-config-text=\"area\">Bandra West</span>, <span data-config-text=\"city\">Mumbai</span></li>');

  // Formspree
  content = content.replace(/action=\"https:\/\/formspree\.io\/f\/PLACEHOLDER\"/g, 'action=\"https://formspree.io/f/PLACEHOLDER\" data-config-action=\"formspreeId\"');

  // Google maps
  content = content.replace(/<div class=\"map-placeholder(.*?)\">\s*Google Maps Embed Placeholder\s*<\/div>/g, '<div class=\"map-placeholder$1\">\n        <iframe src=\"https://www.google.com/maps/embed?pb=PLACEHOLDER\" width=\"100%\" height=\"450\" style=\"border:0;\" allowfullscreen=\"\" loading=\"lazy\" referrerpolicy=\"no-referrer-when-downgrade\" data-config-src=\"googleMapsEmbed\"></iframe>\n      </div>');

  // Calendly
  content = content.replace(/<div class=\"calendly-placeholder\">Calendly Embed Placeholder<\/div>/g, '<div class=\"calendly-inline-widget\" data-url=\"https://calendly.com/PLACEHOLDER\" style=\"min-width:320px;height:700px;\" data-config-calendly></div>\n          <script type=\"text/javascript\" src=\"https://assets.calendly.com/assets/external/widget.js\" async></script>');

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content);
    console.log('Updated ' + file);
  } else {
    console.log('No changes needed in ' + file);
  }
});
