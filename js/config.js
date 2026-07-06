// FILE: js/config.js
// PURPOSE: Single source of truth for all client-specific content.
//          Every piece of clinic data lives here. Never hardcode
//          anything in HTML, CSS, or other JS files.
// DEPENDS ON: Nothing — must be loaded FIRST on every page.

const CONFIG = {

  // ── DEBUG MODE ──────────────────────────────
  // Set to false before going live.
  debug: true,

  // ── CLINIC IDENTITY ─────────────────────────
  clinicName: "Dr. Meera Sharma Skin & Hair Clinic",
  doctorName: "Dr. Meera Sharma",
  tagline: "Radiant Skin & Healthy Hair Starts Here",
  credentials: "MBBS, MD (Dermatology) · Mumbai University",

  // ── CONTACT ─────────────────────────────────
  phone: "+91 8655126504",
  whatsappNumber: "918655126504",   // No +, no spaces — for wa.me links
  email: "hello@drmeera.in",
  address: "123, Linking Road, Bandra West",
  area: "Bandra West",
  city: "Mumbai",
  pincode: "400050",

  // ── TIMINGS ─────────────────────────────────
  weekdayHours: "Monday – Friday: 9:00 AM – 7:00 PM",
  saturdayHours: "Saturday: 10:00 AM – 4:00 PM",
  sundayClosed: true,

  // ── SOCIAL LINKS ────────────────────────────
  instagram: "https://instagram.com/placeholder",
  facebook: "https://facebook.com/placeholder",
  youtube: "https://youtube.com/placeholder",

  // ── INTEGRATIONS (replace placeholders before going live) ──
  calendlyUrl: "https://calendly.com/avadhut-gore24-calendy-sakec/30min",
  formspreeId: "PLACEHOLDER",               // Used in action="https://formspree.io/f/{id}"
  ga4Id: "G-PLACEHOLDER",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15584.036404286748!2d72.89228833296973!3d19.126220358575413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c7edd31d3b3d%3A0x2663cdb44ac6613a!2sDr.%20Sejal%20Saheta!5e0!3m2!1sen!2sin!4v1778950680517!5m2!1sen!2sin",

  // ── STATS ───────────────────────────────────
  yearsExperience: "15+",
  patientsTreated: "10,000+",
  googleRating: "4.9",
  totalTreatments: "50+",

  // ── FEES ────────────────────────────────────
  consultationFee: "₹600",
  followUpFee: "₹300",

  // ── COLORS (override CSS variables if needed) ──
  // Leave as null to use the defaults in style.css
  primaryColor: null,
  accentColor: null,

  // ── FEATURE FLAGS ───────────────────────────
  features: {
    chatbot: true,
    quiz: true,
    photoSubmission: true,
    dashboard: true,
    blog: true,
    hindiToggle: true,
  },

  // ── NAVIGATION LINKS ────────────────────────
  navLinks: [
    { label: "Home", href: "index.html" },
    { label: "Services", href: "services.html" },
    { label: "Doctor", href: "doctor.html" },
    { label: "Gallery", href: "gallery.html" },
    { label: "Blog", href: "blog.html" },
    { label: "Book Now", href: "booking.html", cta: true },
  ],

  // ── SERVICES (used on index.html highlights + services.html) ──
  services: [
    {
      id: "acne",
      title: "Acne & Pimple Treatment",
      category: "skin",
      icon: "zap",
      summary: "Targeted treatment for all types of acne — from mild breakouts to severe cystic acne — using a combination of topical therapy and in-clinic procedures.",
      duration: "45 min",
    },
    {
      id: "pigmentation",
      title: "Pigmentation & Dark Spots",
      category: "skin",
      icon: "sun",
      summary: "Customised protocols to reduce melasma, sunspots, post-acne marks and uneven skin tone using chemical peels, lasers and brightening agents.",
      duration: "60 min",
    },
    {
      id: "hair-loss",
      title: "Hair Loss & PRP Therapy",
      category: "hair",
      icon: "wind",
      summary: "Evidence-based hair restoration including PRP therapy, mesotherapy and personalised nutritional support to combat thinning and hair fall.",
      duration: "60 min",
    },
    {
      id: "laser",
      title: "Laser Skin Resurfacing",
      category: "laser",
      icon: "crosshair",
      summary: "State-of-the-art fractional laser technology to smooth texture, reduce scars, and reveal younger-looking skin with minimal downtime.",
      duration: "90 min",
    },
    {
      id: "anti-ageing",
      title: "Anti-Ageing Treatments",
      category: "aesthetic",
      icon: "sparkles",
      summary: "From botulinum toxin to dermal fillers and collagen-stimulating therapies — tailored to restore volume and reduce fine lines naturally.",
      duration: "45 min",
    },
    {
      id: "chemical-peel",
      title: "Chemical Peels",
      category: "skin",
      icon: "layers",
      summary: "Superficial to medium-depth peels for acne, pigmentation, dullness and uneven skin texture. Safe for all Indian skin tones.",
      duration: "30 min",
    },
  ],

  // ── TESTIMONIALS ────────────────────────────
  testimonials: [
    {
      name: "Ananya Desai",
      area: "Bandra, Mumbai",
      rating: 5,
      text: "Dr. Sharma diagnosed my skin issue correctly within minutes. After 3 months of treatment my acne is completely gone. Best dermatologist I've visited!",
    },
    {
      name: "Rohan Mehta",
      area: "Andheri, Mumbai",
      rating: 5,
      text: "I was struggling with hairfall for 2 years. The PRP treatment here made a visible difference within 6 sessions. Professional staff and a clean clinic.",
    },
    {
      name: "Priya Joshi",
      area: "Juhu, Mumbai",
      rating: 5,
      text: "The laser pigmentation treatment worked beautifully on my stubborn melasma. Dr. Sharma takes time to explain everything — no unnecessary upselling.",
    },
  ],

  // ── DOCTOR CREDENTIALS ──────────────────────
  doctorCredentials: [
    { degree: "MBBS", institution: "Grant Medical College, Mumbai", year: "2005" },
    { degree: "MD Dermatology", institution: "KEM Hospital, Mumbai", year: "2009" },
    { degree: "Fellowship – Aesthetic Medicine", institution: "IADVL, New Delhi", year: "2011" },
    { degree: "Trichology Certification", institution: "International Association of Trichologists", year: "2013" },
  ],

  // ── BLOG POSTS (placeholder) ─────────────────
  blogPosts: [
    {
      slug: "monsoon-skin-care-mumbai",
      title: "5 Things Your Skin Needs During Mumbai's Monsoon Season",
      excerpt: "High humidity, sweat, and pollution make monsoon one of the harshest seasons for your skin. Here's what to do.",
      category: "skin",
      date: "April 15, 2025",
      readTime: "5 min",
      featured: true,
    },
    {
      slug: "acne-myths-busted",
      title: "7 Acne Myths Busted by a Dermatologist",
      excerpt: "From toothpaste spot treatments to dairy-free diets — we separate fact from fiction on one of skin care's most misunderstood conditions.",
      category: "acne",
      date: "March 28, 2025",
      readTime: "6 min",
      featured: false,
    },
    {
      slug: "prp-hair-loss-guide",
      title: "Is PRP the Right Treatment for Your Hair Loss?",
      excerpt: "PRP therapy is one of the most requested treatments at our clinic. Here's an honest guide to who it works for — and who it doesn't.",
      category: "hair",
      date: "March 10, 2025",
      readTime: "7 min",
      featured: false,
    },
  ],
};

// Freeze so no other script can accidentally mutate config
Object.freeze(CONFIG);
Object.freeze(CONFIG.features);

if (CONFIG.debug) console.log("[config.js] CONFIG loaded:", CONFIG.clinicName);
