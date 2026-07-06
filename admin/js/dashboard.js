/**
 * ADMIN DASHBOARD - GA4 INTEGRATION
 * Connects to a GA4 backend proxy, caches data, and updates charts.
 */

const GA4_CONFIG = {
  // If you build a backend proxy (see ga4_integration_guide.md), place the URL here
  PROXY_URL: '/api/ga4',
  CACHE_KEY: 'clinic_dashboard_ga4_data',
  CACHE_EXPIRY_MS: 4 * 60 * 60 * 1000, // 4 hours
  PROPERTY_ID: 'YOUR_GA4_PROPERTY_ID' // E.g., '123456789'
};

// ─── STATE ──────────────────────────────────────────────────
let dashboardData = null;

// ─── INIT ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();

  // Set current week date
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(monday.getDate() - monday.getDay() + 1);
  const dateEl = document.getElementById('current-week-date');
  if (dateEl) {
    dateEl.innerText = monday.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  }
});

// Exposed function for the password gate (in dashboard.html)
window.checkPassword = function() {
  const pass = document.getElementById('admin-pass').value;
  if (pass === 'clinic123') {
    document.getElementById('password-gate').style.display = 'none';
    document.body.style.overflow = 'auto';
    loadDashboardData();
  } else {
    document.getElementById('pass-error').style.display = 'block';
  }
};

// ─── DATA FETCHING & CACHING ────────────────────────────────
async function loadDashboardData() {
  showSkeletons();
  
  try {
    // 1. Check Cache
    const cached = localStorage.getItem(GA4_CONFIG.CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Date.now() - parsed.timestamp < GA4_CONFIG.CACHE_EXPIRY_MS) {
        dashboardData = parsed.data;
        populateDashboard(dashboardData);
        return;
      }
    }

    // 2. Fetch from Proxy
    // Note: Since this is a static template, this fetch will fail unless the backend is set up.
    // We catch the error and load mock data gracefully.
    const response = await fetch(`${GA4_CONFIG.PROXY_URL}?propertyId=${GA4_CONFIG.PROPERTY_ID}`);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    dashboardData = data;
    
    // 3. Save to Cache
    localStorage.setItem(GA4_CONFIG.CACHE_KEY, JSON.stringify({
      timestamp: Date.now(),
      data: dashboardData
    }));

    populateDashboard(dashboardData);

  } catch (error) {
    console.warn('GA4 Fetch Failed. Falling back to Mock Data.', error);
    loadMockData();
  }
}

// ─── POPULATION LOGIC ───────────────────────────────────────
function populateDashboard(data) {
  hideSkeletons();
  initCharts(data);
  populateEnquiryTable(data.enquiries);
}

function showSkeletons() {
  // In a full implementation, you'd toggle CSS skeleton classes here.
  // For simplicity, we just log and proceed.
  console.log("Loading data...");
}

function hideSkeletons() {
  console.log("Data loaded.");
}

// ─── MOCK DATA FALLBACK ─────────────────────────────────────
function loadMockData() {
  const mockData = {
    weeklyVisitors: {
      thisWeek: [150, 230, 210, 280, 250, 190, 142],
      lastWeek: [130, 190, 180, 220, 240, 170, 120]
    },
    sources: [45, 25, 15, 10, 5],
    monthlyEnquiries: [45, 52, 58, 64],
    enquiries: [
      { date: 'Today, 10:30 AM', name: 'Priya Sharma', phone: '+91 98765 43210', concern: 'Cystic Acne', source: 'Quiz Lead' },
      { date: 'Today, 09:15 AM', name: 'Rahul Desai', phone: '+91 91234 56789', concern: 'Hair Loss (PRP)', source: 'WhatsApp' },
      { date: 'Yesterday, 4:45 PM', name: 'Sneha Patel', phone: '+91 99887 76655', concern: 'Laser Hair Removal', source: 'Direct Form' },
      { date: 'Yesterday, 2:20 PM', name: 'Amit Kumar', phone: '+91 98712 34567', concern: 'Tattoo Removal', source: 'WhatsApp' },
      { date: 'Mon, 11:10 AM', name: 'Neha Gupta', phone: '+91 90123 45678', concern: 'Melasma', source: 'Quiz Lead' },
      { date: 'Mon, 08:30 AM', name: 'Vikas Singh', phone: '+91 93456 78901', concern: 'Dandruff/Scalp', source: 'WhatsApp' },
      { date: 'Sun, 6:00 PM', name: 'Pooja Reddy', phone: '+91 94567 89012', concern: 'Anti-Ageing (Botox)', source: 'Direct Form' },
      { date: 'Sun, 1:15 PM', name: 'Rohan Mehta', phone: '+91 95678 90123', concern: 'Acne Scars', source: 'Quiz Lead' },
      { date: 'Sat, 5:40 PM', name: 'Kavita Joshi', phone: '+91 96789 01234', concern: 'Skin Brightening', source: 'WhatsApp' },
      { date: 'Sat, 11:05 AM', name: 'Arun Iyer', phone: '+91 97890 12345', concern: 'General Checkup', source: 'Direct Form' },
    ]
  };
  populateDashboard(mockData);
}

// ─── CHARTS (CHART.JS) ──────────────────────────────────────
function initCharts(data) {
  // 1. Visitor Line Chart
  const ctxVisitor = document.getElementById('visitorChart');
  if (ctxVisitor) {
    new Chart(ctxVisitor.getContext('2d'), {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'This Week',
            data: data.weeklyVisitors.thisWeek,
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4
          },
          {
            label: 'Last Week',
            data: data.weeklyVisitors.lastWeek,
            borderColor: '#cbd5e1',
            borderWidth: 2,
            borderDash: [5, 5],
            fill: false,
            tension: 0.4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'top' } },
        scales: { y: { beginAtZero: true, grid: { borderDash: [2, 4] } }, x: { grid: { display: false } } }
      }
    });
  }

  // 2. Source Pie Chart
  const ctxSource = document.getElementById('sourceChart');
  if (ctxSource) {
    new Chart(ctxSource.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Google Search', 'Instagram', 'Direct', 'WhatsApp', 'Other'],
        datasets: [{
          data: data.sources,
          backgroundColor: ['#3b82f6', '#ec4899', '#10b981', '#25D366', '#94a3b8'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { 
          legend: { position: 'right', labels: { boxWidth: 12, font: { size: 12 } } }
        },
        cutout: '65%'
      }
    });
  }

  // 3. Monthly Bar Chart
  const ctxMonthly = document.getElementById('monthlyChart');
  if (ctxMonthly) {
    new Chart(ctxMonthly.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'This Week'],
        datasets: [
          {
            label: 'Enquiries',
            data: data.monthlyEnquiries,
            backgroundColor: '#10b981',
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, grid: { borderDash: [2, 4] } }, x: { grid: { display: false } } }
      }
    });
  }
}

// ─── TABLES ─────────────────────────────────────────────────
function populateEnquiryTable(enquiries) {
  const tbody = document.getElementById('enquiry-log-body');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  enquiries.forEach(eq => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${eq.date}</td>
      <td><strong>${eq.name}</strong></td>
      <td>${eq.phone}</td>
      <td><span style="background:#f1f5f9; padding:4px 8px; border-radius:4px; font-size:12px;">${eq.concern}</span></td>
      <td>${eq.source}</td>
      <td><a href="https://wa.me/${eq.phone.replace(/[^0-9]/g, '')}" target="_blank" style="color:#10b981; text-decoration:none; font-weight:600;"><i data-lucide="message-circle" style="width:16px; height:16px; vertical-align:middle;"></i> Reply</a></td>
    `;
    tbody.appendChild(tr);
  });
}
