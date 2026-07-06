// FILE: js/dashboard.js
// PURPOSE: Admin dashboard logic — renders KPI cards, Chart.js charts,
//          sidebar toggle, and mock data for demo purposes.
//          Real data integration (API/backend) replaces mock data in production.
// DEPENDS ON: js/config.js, Chart.js CDN

'use strict';

/* ══════════════════════════════════════
   MOCK DATA
   Replace with real API calls in production.
══════════════════════════════════════ */
const MOCK = {
  kpis: {
    appointmentsToday: 12,
    appointmentsDelta: '+3 vs yesterday',
    revenueMonth:      48600,
    revenueDelta:      '+12% vs last month',
    newPatients:       4,
    newPatientsDelta:  '+1 vs yesterday',
    googleRating:      CONFIG.googleRating,
    ratingDelta:       'Based on 312 reviews',
  },

  // Last 30 days — appointments per day (simplified to 4 weeks)
  appointmentsChart: {
    labels: [
      'Week 1', 'Week 2', 'Week 3', 'Week 4',
    ],
    data: [42, 58, 51, 67],
  },

  // Last 6 months — revenue in INR
  revenueChart: {
    labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
    data:   [38000, 42000, 35000, 51000, 44000, 48600],
  },

  // Recent appointments table
  recentAppointments: [
    { time: '09:00 AM', name: 'Priya Joshi',    concern: 'Acne',         status: 'Confirmed' },
    { time: '09:45 AM', name: 'Ravi Kulkarni',  concern: 'Hair Loss',    status: 'Confirmed' },
    { time: '10:30 AM', name: 'Ananya Desai',   concern: 'Pigmentation', status: 'In Clinic' },
    { time: '11:15 AM', name: 'Suresh Patil',   concern: 'Follow-up',    status: 'Confirmed' },
    { time: '12:00 PM', name: 'Meena Shah',     concern: 'Anti-Ageing',  status: 'Pending'   },
    { time: '02:00 PM', name: 'Kiran Nair',     concern: 'Laser',        status: 'Confirmed' },
  ],
};

/* ══════════════════════════════════════
   CHART.JS DEFAULTS
══════════════════════════════════════ */
const CHART_COLORS = {
  primary:      '#1a56db',
  accent:       '#0ea5e9',
  primaryLight: 'rgba(26,86,219,0.12)',
  accentLight:  'rgba(14,165,233,0.12)',
  border:       '#e2e8f0',
  text:         '#475569',
};

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  if (!CONFIG.features.dashboard) return;

  initSidebarNav();
  initSidebarToggle();
  renderKPIs();
  renderAppointmentsChart();
  renderRevenueChart();
  renderRecentAppointments();
  renderAIInsightsPlaceholder();
  setDashboardDate();
  initLucide();

  if (CONFIG.debug) console.log('[dashboard.js] Dashboard initialised');
});

/* ══════════════════════════════════════
   SIDEBAR NAVIGATION (highlight active)
══════════════════════════════════════ */
function initSidebarNav() {
  const navLinks = document.querySelectorAll('.dashboard-nav__link');
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      // Don't intercept external links
      if (link.href.includes('index.html')) return;
      e.preventDefault();
      navLinks.forEach(l => {
        l.classList.remove('dashboard-nav__link--active');
        l.removeAttribute('aria-current');
      });
      link.classList.add('dashboard-nav__link--active');
      link.setAttribute('aria-current', 'page');

      const targetId = link.getAttribute('href')?.replace('#', '');
      if (targetId) {
        const section = document.getElementById(targetId);
        section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ══════════════════════════════════════
   SIDEBAR TOGGLE (mobile)
══════════════════════════════════════ */
function initSidebarToggle() {
  const btn     = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('dashboard-sidebar');
  if (!btn || !sidebar) return;

  btn.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('dashboard-sidebar--open');
    btn.setAttribute('aria-expanded', isOpen.toString());
  });
}

/* ══════════════════════════════════════
   KPI CARDS
══════════════════════════════════════ */
function renderKPIs() {
  const { kpis } = MOCK;

  setDashValue('kpi-appt-value', kpis.appointmentsToday);
  setDashValue('kpi-appt-delta', kpis.appointmentsDelta);

  setDashValue('kpi-rev-value',  formatCurrency(kpis.revenueMonth));
  setDashValue('kpi-rev-delta',  kpis.revenueDelta);

  setDashValue('kpi-pat-value',  kpis.newPatients);
  setDashValue('kpi-pat-delta',  kpis.newPatientsDelta);

  setDashValue('kpi-rat-value',  kpis.googleRating + ' ★');
  setDashValue('kpi-rat-delta',  kpis.ratingDelta);

  // Add positive/negative colouring to deltas
  document.querySelectorAll('.kpi-card__delta').forEach(el => {
    const text = el.textContent || '';
    el.classList.remove('kpi-card__delta--up', 'kpi-card__delta--down');
    if (text.startsWith('+')) el.classList.add('kpi-card__delta--up');
    if (text.startsWith('-')) el.classList.add('kpi-card__delta--down');
  });
}

function formatCurrency(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

/* ══════════════════════════════════════
   APPOINTMENTS CHART (Bar)
══════════════════════════════════════ */
function renderAppointmentsChart() {
  const canvas = document.getElementById('appointments-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  new Chart(canvas, {
    type: 'bar',
    data: {
      labels:   MOCK.appointmentsChart.labels,
      datasets: [{
        label:           'Appointments',
        data:            MOCK.appointmentsChart.data,
        backgroundColor: CHART_COLORS.primaryLight,
        borderColor:     CHART_COLORS.primary,
        borderWidth:     2,
        borderRadius:    8,
        borderSkipped:   false,
      }],
    },
    options: {
      responsive:          true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.parsed.y} appointments`,
          },
        },
      },
      scales: {
        x: {
          grid:  { display: false },
          ticks: { color: CHART_COLORS.text, font: { family: "'Plus Jakarta Sans', sans-serif" } },
        },
        y: {
          beginAtZero: true,
          grid:  { color: CHART_COLORS.border },
          ticks: {
            color:     CHART_COLORS.text,
            font:      { family: "'Plus Jakarta Sans', sans-serif" },
            stepSize:  10,
          },
        },
      },
    },
  });
}

/* ══════════════════════════════════════
   REVENUE CHART (Line)
══════════════════════════════════════ */
function renderRevenueChart() {
  const canvas = document.getElementById('revenue-chart');
  if (!canvas || typeof Chart === 'undefined') return;

  new Chart(canvas, {
    type: 'line',
    data: {
      labels:   MOCK.revenueChart.labels,
      datasets: [{
        label:           'Revenue (₹)',
        data:            MOCK.revenueChart.data,
        borderColor:     CHART_COLORS.accent,
        backgroundColor: CHART_COLORS.accentLight,
        borderWidth:     2.5,
        pointBackgroundColor: CHART_COLORS.accent,
        pointRadius:     5,
        pointHoverRadius: 7,
        fill:            true,
        tension:         0.4,
      }],
    },
    options: {
      responsive:          true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` ${formatCurrency(ctx.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid:  { display: false },
          ticks: { color: CHART_COLORS.text, font: { family: "'Plus Jakarta Sans', sans-serif" } },
        },
        y: {
          beginAtZero: false,
          grid:  { color: CHART_COLORS.border },
          ticks: {
            color: CHART_COLORS.text,
            font:  { family: "'Plus Jakarta Sans', sans-serif" },
            callback: v => '₹' + (v / 1000).toFixed(0) + 'k',
          },
        },
      },
    },
  });
}

/* ══════════════════════════════════════
   RECENT APPOINTMENTS TABLE
══════════════════════════════════════ */
function renderRecentAppointments() {
  // Find or create section
  const appointmentsSection = document.getElementById('appointments');
  if (!appointmentsSection) return;

  const tableHTML = `
    <div class="dashboard-table-wrapper" style="margin-top:24px;">
      <table class="dashboard-table" aria-label="Today's appointments">
        <thead>
          <tr>
            <th scope="col">Time</th>
            <th scope="col">Patient</th>
            <th scope="col">Concern</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          ${MOCK.recentAppointments.map(appt => `
            <tr>
              <td>${appt.time}</td>
              <td>${appt.name}</td>
              <td>${appt.concern}</td>
              <td>
                <span class="appt-status appt-status--${appt.status.toLowerCase().replace(' ', '-')}">
                  ${appt.status}
                </span>
              </td>
            </tr>`
          ).join('')}
        </tbody>
      </table>
    </div>`;

  appointmentsSection.insertAdjacentHTML('beforeend', tableHTML);
}

/* ══════════════════════════════════════
   AI INSIGHTS PLACEHOLDER
   Real AI calls handled by ai-insights.js
══════════════════════════════════════ */
function renderAIInsightsPlaceholder() {
  const content  = document.getElementById('ai-insights-content');
  const loadMsg  = document.getElementById('ai-loading-msg');
  if (!content) return;

  // Show static placeholder until ai-insights.js loads real data
  setTimeout(() => {
    if (loadMsg) loadMsg.style.display = 'none';
    content.innerHTML = `
      <ul class="ai-insight-list">
        <li class="ai-insight-item ai-insight-item--positive">
          <i data-lucide="trending-up"></i>
          Appointments are up <strong>15%</strong> compared to last month. Consider adding a Saturday evening slot.
        </li>
        <li class="ai-insight-item ai-insight-item--info">
          <i data-lucide="users"></i>
          <strong>68%</strong> of new patients this month came via Google Search. Ensure your GMB profile is updated.
        </li>
        <li class="ai-insight-item ai-insight-item--warning">
          <i data-lucide="alert-circle"></i>
          3 patients have not had a follow-up in over 60 days. Consider sending a reminder.
        </li>
        <li class="ai-insight-item ai-insight-item--positive">
          <i data-lucide="star"></i>
          Your Google Rating of ${CONFIG.googleRating}★ is above the Mumbai clinic average of 4.5★. Keep up the great work!
        </li>
      </ul>
      <p class="ai-insights-disclaimer">
        Insights are generated from your clinic's data. Connect to AI Insights (Step 15) for live analysis.
      </p>`;
    initLucide();
  }, 800);
}

/* ══════════════════════════════════════
   HELPERS
══════════════════════════════════════ */
function setDashValue(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined && value !== null) el.textContent = value;
}

function setDashboardDate() {
  const el = document.getElementById('dashboard-date');
  if (!el) return;
  el.textContent = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
}

function initLucide() {
  if (typeof lucide !== 'undefined') lucide.createIcons();
}
