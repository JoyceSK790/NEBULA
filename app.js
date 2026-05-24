// ======================================
// NEBULA HEALTH — MAIN APPLICATION
// All feature logic and UI interactions
// ======================================

// ===== STATE =====
const state = {
  selectedSymptoms: [],
  selectedRegion: 'head',
  severity: 1,
  appointments: [],
  drugs: [],
  apptType: 'consultation',
  reminderEnabled: false,
  currentHistoryTab: 'overview',
  drugsTakenToday: new Set()
};

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavbar();
  initScrollReveal();
  initCounters();
  renderDoctors();
  renderSymptomTags();
  populateDoctorSelect();
  renderHistory('overview');
  renderRecommendations();
  renderDrugs();
  setDateDefaults();
  initSampleAppointments();
  initSampleDrugs();
});

// ===== PRELOADER =====
function initPreloader() {
  const loader = document.getElementById('preloader');
  const messages = ['Initializing Health Intelligence...', 'Loading AI Models...', 'Connecting Secure Network...', 'Ready.'];
  let mi = 0;
  const sub = document.querySelector('.preloader-sub');
  const interval = setInterval(() => {
    mi++;
    if (mi < messages.length && sub) sub.textContent = messages[mi];
    if (mi >= messages.length - 1) clearInterval(interval);
  }, 400);
  setTimeout(() => {
    loader.classList.add('fade-out');
    setTimeout(() => loader.remove(), 700);
  }, 1800);
}

// ===== NAVBAR =====
function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
    updateActiveNav();
  });
}

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= 80 && rect.bottom >= 80) {
      links.forEach(l => {
        l.classList.remove('active');
        if (l.getAttribute('href') === '#' + sec.id) l.classList.add('active');
      });
    }
  });
}

function toggleMenu() {
  const links = document.getElementById('navLinks');
  links.classList.toggle('open');
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const els = document.querySelectorAll('.feature-card, .doctor-card, .rec-card');
  els.forEach(el => el.classList.add('reveal'));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add('visible'), delay);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ===== COUNTERS =====
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, 0, target, 1500);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

function animateCounter(el, start, end, duration) {
  const range = end - start;
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(start + range * eased);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ===== NAVIGATION =====
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== DOCTORS =====
function renderDoctors(filter = 'all') {
  const grid = document.getElementById('doctorsGrid');
  const docs = filter === 'all' ? NEBULA_DATA.doctors : NEBULA_DATA.doctors.filter(d => d.category === filter);
  grid.innerHTML = docs.map(doc => `
    <div class="doctor-card reveal" data-category="${doc.category}">
      <div class="doc-avatar">
        ${doc.emoji}
        <div class="doc-status-dot ${doc.status}"></div>
      </div>
      <h3>${doc.name}</h3>
      <div class="doc-specialty">${doc.specialty}</div>
      <div class="doc-rating">${'⭐'.repeat(Math.round(doc.rating))} ${doc.rating} (${doc.reviews})</div>
      <div class="doc-info">
        <div class="doc-stat"><strong>${doc.patients.toLocaleString()}</strong>Patients</div>
        <div class="doc-stat"><strong>${doc.exp}</strong>Experience</div>
        <div class="doc-stat"><strong>${doc.status === 'online' ? '🟢' : '⚫'}</strong>Status</div>
      </div>
      <div class="doc-actions">
        <button class="btn-contact primary" onclick="openDoctorModal(${doc.id})">📧 Contact</button>
        <button class="btn-contact secondary" onclick="bookWithDoctor(${doc.id})">📅 Book</button>
      </div>
    </div>
  `).join('');
  setTimeout(initScrollReveal, 100);
}

function filterDoctors(btn, cat) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderDoctors(cat);
}

function openDoctorModal(id) {
  const doc = NEBULA_DATA.doctors.find(d => d.id === id);
  if (!doc) return;
  document.getElementById('modalDoctorContent').innerHTML = `
    <div class="modal-doc-avatar">${doc.emoji}</div>
    <div class="modal-doc-name">${doc.name}</div>
    <div class="modal-doc-spec">${doc.specialty}</div>
    <p style="text-align:center;color:var(--text-secondary);font-size:0.88rem;margin-bottom:20px;">${doc.bio}</p>
    <div class="modal-info-grid">
      <div class="modal-info-item"><label>Rating</label><span>⭐ ${doc.rating} / 5.0</span></div>
      <div class="modal-info-item"><label>Patients</label><span>${doc.patients.toLocaleString()}</span></div>
      <div class="modal-info-item"><label>Experience</label><span>${doc.exp}</span></div>
      <div class="modal-info-item"><label>Availability</label><span>${doc.availability}</span></div>
      <div class="modal-info-item"><label>Languages</label><span>${doc.languages}</span></div>
      <div class="modal-info-item"><label>Status</label><span>${doc.status === 'online' ? '🟢 Available Now' : '⚫ Offline'}</span></div>
    </div>
    <div class="modal-info-item" style="margin-bottom:12px;"><label>Email Address</label><span style="font-family:var(--font-mono);color:var(--accent-cyan);">${doc.email}</span></div>
    <div class="modal-info-item" style="margin-bottom:16px;"><label>Phone</label><span>${doc.phone}</span></div>
    <a href="mailto:${doc.email}?subject=Appointment Request - NEBULA Health&body=Dear ${doc.name},%0D%0A%0D%0AI would like to request a consultation.%0D%0A%0D%0AThank you." class="email-btn">
      📧 Send Email to ${doc.name}
    </a>
  `;
  document.getElementById('doctorModal').classList.remove('hidden');
}

function closeDoctorModal() {
  document.getElementById('doctorModal').classList.add('hidden');
}

function bookWithDoctor(id) {
  const doc = NEBULA_DATA.doctors.find(d => d.id === id);
  if (doc) {
    const sel = document.getElementById('apptDoctor');
    if (sel) sel.value = doc.name;
    scrollToSection('appointments');
    showToast('📅', `Booking with ${doc.name}`);
  }
}

// ===== SYMPTOM CHECKER =====
function renderSymptomTags() {
  const container = document.getElementById('symptomTags');
  const syms = NEBULA_DATA.symptoms[state.selectedRegion] || [];
  container.innerHTML = syms.map(s => `
    <button class="symptom-tag ${state.selectedSymptoms.includes(s) ? 'selected' : ''}" onclick="toggleSymptom('${s}')">${s}</button>
  `).join('');
}

function selectRegion(btn, region) {
  document.querySelectorAll('.region-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.selectedRegion = region;
  renderSymptomTags();
}

function toggleSymptom(sym) {
  const idx = state.selectedSymptoms.indexOf(sym);
  if (idx === -1) state.selectedSymptoms.push(sym);
  else state.selectedSymptoms.splice(idx, 1);
  renderSymptomTags();
  renderSelectedSymptoms();
}

function renderSelectedSymptoms() {
  const list = document.getElementById('selectedSymptoms');
  const count = document.getElementById('selectedCount');
  count.textContent = state.selectedSymptoms.length;
  list.innerHTML = state.selectedSymptoms.map(s => `
    <span class="sel-tag">${s} <button onclick="toggleSymptom('${s}')">✕</button></span>
  `).join('');
}

function setSeverity(btn, sev) {
  document.querySelectorAll('.sev-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.severity = sev;
}

function analyzeSymptoms() {
  if (state.selectedSymptoms.length === 0) {
    showToast('⚠️', 'Please select at least one symptom');
    return;
  }
  const result = document.getElementById('symptomResult');
  result.innerHTML = `<div class="result-placeholder"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div><p>Analyzing symptoms...</p></div>`;

  setTimeout(() => {
    const sevMap = { 1: 'mild', 2: 'moderate', 3: 'severe' };
    const sevKey = sevMap[state.severity];
    const region = state.selectedRegion;
    const diagnosis = NEBULA_DATA.diagnoses[region]?.[sevKey] || NEBULA_DATA.diagnoses.general[sevKey];
    const urgencyColors = { low: '#00e676', medium: '#f0c040', high: '#ff7043', critical: '#ff2d78' };
    const urgencyLabels = { low: '🟢 Low Priority', medium: '🟡 Monitor Closely', high: '🟠 Seek Care Soon', critical: '🔴 EMERGENCY' };
    const doc = NEBULA_DATA.doctors.find(d => d.category === (region === 'head' || region === 'limbs' ? 'general' : region === 'chest' ? 'cardiology' : 'general'));

    result.innerHTML = `
      <div style="animation: fade-up 0.5s ease both;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
          <h3 style="font-family:var(--font-display);font-size:1.2rem;">AI Diagnosis Report</h3>
          <span style="font-size:0.72rem;font-family:var(--font-mono);color:var(--text-muted);">${new Date().toLocaleTimeString()}</span>
        </div>
        <div style="background:rgba(0,245,212,0.05);border:1px solid rgba(0,245,212,0.2);border-radius:12px;padding:16px;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            <span style="font-size:1.8rem;">🔬</span>
            <div>
              <div style="font-family:var(--font-display);font-size:1rem;font-weight:700;">${diagnosis.condition}</div>
              <div style="font-size:0.72rem;color:${urgencyColors[diagnosis.urgency]};margin-top:3px;">${urgencyLabels[diagnosis.urgency]}</div>
            </div>
          </div>
          <p style="font-size:0.875rem;color:var(--text-secondary);line-height:1.6;">${diagnosis.description}</p>
        </div>
        <div style="margin-bottom:16px;">
          <h4 style="font-size:0.78rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:10px;">Symptoms Analyzed</h4>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${state.selectedSymptoms.map(s => `<span style="background:rgba(123,47,247,0.15);border:1px solid rgba(123,47,247,0.3);color:var(--text-primary);padding:3px 10px;border-radius:10px;font-size:0.78rem;">${s}</span>`).join('')}
          </div>
        </div>
        <div style="margin-bottom:16px;">
          <h4 style="font-size:0.78rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:10px;">Recommendations</h4>
          ${diagnosis.recommendations.map((r, i) => `
            <div style="display:flex;gap:10px;margin-bottom:8px;align-items:flex-start;">
              <span style="color:var(--accent-cyan);font-weight:700;font-size:0.8rem;min-width:20px;">${i + 1}.</span>
              <span style="font-size:0.875rem;color:var(--text-secondary);">${r}</span>
            </div>
          `).join('')}
        </div>
        ${doc ? `
        <div style="background:var(--bg-secondary);border:1px solid var(--border);border-radius:10px;padding:14px;display:flex;align-items:center;gap:12px;">
          <span style="font-size:1.5rem;">${doc.emoji}</span>
          <div style="flex:1;">
            <div style="font-size:0.85rem;font-weight:600;">${doc.name}</div>
            <div style="font-size:0.75rem;color:var(--text-muted);">Recommended Specialist · ${doc.specialty}</div>
          </div>
          <button class="btn-contact primary" onclick="openDoctorModal(${doc.id})" style="padding:7px 14px;font-size:0.78rem;">Contact</button>
        </div>` : ''}
        <p style="font-size:0.72rem;color:var(--text-muted);margin-top:14px;text-align:center;font-style:italic;">⚠️ This is an AI assessment only. Always consult a licensed physician for medical decisions.</p>
      </div>
    `;
  }, 2000);
}

// ===== APPOINTMENTS =====
function setDateDefaults() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateEl = document.getElementById('apptDate');
  const drugEl = document.getElementById('drugStart');
  if (dateEl) dateEl.min = today.toISOString().split('T')[0];
  if (drugEl) drugEl.value = today.toISOString().split('T')[0];
}

function populateDoctorSelect() {
  const sel = document.getElementById('apptDoctor');
  if (!sel) return;
  sel.innerHTML = `<option value="">Select a doctor</option>` +
    NEBULA_DATA.doctors.map(d => `<option value="${d.name}">${d.name} — ${d.specialty}</option>`).join('');
}

function setApptType(btn, type) {
  document.querySelectorAll('.appt-type-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.apptType = type;
}

function initSampleAppointments() {
  state.appointments = [
    { id: 1, name: "Alex Johnson", doctor: "Dr. Amara Osei", type: "consultation", date: "2025-06-22", time: "10:00 AM", notes: "Routine cardiac check" },
    { id: 2, name: "Alex Johnson", doctor: "Dr. Sofia Mendes", type: "follow-up", date: "2025-07-05", time: "02:00 PM", notes: "Hypertension follow-up" }
  ];
  renderAppointments();
}

function bookAppointment() {
  const name = document.getElementById('apptName').value.trim();
  const doctor = document.getElementById('apptDoctor').value;
  const date = document.getElementById('apptDate').value;
  const time = document.getElementById('apptTime').value;
  const notes = document.getElementById('apptNotes').value;

  if (!name || !doctor || !date) {
    showToast('⚠️', 'Please fill in name, doctor, and date');
    return;
  }
  const appt = { id: Date.now(), name, doctor, type: state.apptType, date, time, notes };
  state.appointments.unshift(appt);
  renderAppointments();
  showToast('📅', `Appointment booked with ${doctor}!`);
  // Clear form
  document.getElementById('apptName').value = '';
  document.getElementById('apptDoctor').value = '';
  document.getElementById('apptDate').value = '';
  document.getElementById('apptNotes').value = '';
}

function renderAppointments() {
  const list = document.getElementById('appointmentList');
  if (!list) return;
  if (state.appointments.length === 0) {
    list.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:40px;">No appointments scheduled</div>`;
    return;
  }
  list.innerHTML = state.appointments.map(a => `
    <div class="appt-item ${a.type === 'emergency' ? 'urgent' : ''}">
      <div class="appt-details">
        <strong>${a.doctor}</strong>
        <span>📅 ${formatDate(a.date)} at ${a.time}</span>
        <span>📝 ${a.notes || 'No notes'}</span>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
        <span class="appt-badge ${a.type === 'emergency' ? 'urgent' : ''}">${capitalise(a.type)}</span>
        <button onclick="deleteAppointment(${a.id})" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:0.8rem;">✕ Cancel</button>
      </div>
    </div>
  `).join('');
}

function deleteAppointment(id) {
  state.appointments = state.appointments.filter(a => a.id !== id);
  renderAppointments();
  showToast('🗑', 'Appointment cancelled');
}

function toggleReminder(el) {
  el.classList.toggle('on');
  state.reminderEnabled = el.classList.contains('on');
  showToast('🔔', state.reminderEnabled ? 'SMS reminders enabled' : 'SMS reminders disabled');
}

// ===== PATIENT HISTORY =====
function showHistoryTab(btn, tab) {
  document.querySelectorAll('.hn-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.currentHistoryTab = tab;
  renderHistory(tab);
}

function renderHistory(tab) {
  const main = document.getElementById('historyMain');
  if (!main) return;
  switch (tab) {
    case 'overview': renderHistoryOverview(main); break;
    case 'vitals': renderHistoryVitals(main); break;
    case 'conditions': renderHistoryConditions(main); break;
    case 'lab-results': renderHistoryLab(main); break;
    case 'add-record': renderAddRecord(main); break;
  }
}

function renderHistoryOverview(el) {
  const d = NEBULA_DATA.patientHistory.overview;
  el.innerHTML = `
    <h3 style="font-family:var(--font-display);font-weight:700;margin-bottom:20px;">Health Overview</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;">
      ${[['Blood Type', d.bloodType], ['Weight', d.weight], ['Height', d.height], ['BMI', d.bmi]].map(([l, v]) => `
        <div class="vital-card"><label>${l}</label><div class="vital-value">${v}</div></div>
      `).join('')}
    </div>
    <div class="vital-card" style="margin-bottom:12px;">
      <label>Known Allergies</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
        ${d.allergies.map(a => `<span style="background:rgba(255,45,120,0.1);color:#ff2d78;border:1px solid rgba(255,45,120,0.3);padding:4px 12px;border-radius:10px;font-size:0.8rem;">⚠️ ${a}</span>`).join('')}
      </div>
    </div>
    <div class="vital-card" style="margin-bottom:12px;">
      <label>Active Conditions</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
        ${d.conditions.map(c => `<span style="background:rgba(240,192,64,0.1);color:#f0c040;border:1px solid rgba(240,192,64,0.3);padding:4px 12px;border-radius:10px;font-size:0.8rem;">🏥 ${c}</span>`).join('')}
      </div>
    </div>
    <div style="display:flex;gap:12px;">
      <div class="vital-card" style="flex:1;"><label>Last Visit</label><div style="font-size:0.9rem;font-weight:600;">${d.lastVisit}</div></div>
      <div class="vital-card" style="flex:1;"><label>Next Visit</label><div style="font-size:0.9rem;font-weight:600;color:var(--accent-cyan);">${d.nextVisit}</div></div>
    </div>
  `;
}

function renderHistoryVitals(el) {
  const v = NEBULA_DATA.patientHistory.vitals;
  el.innerHTML = `
    <h3 style="font-family:var(--font-display);font-weight:700;margin-bottom:20px;">Latest Vitals</h3>
    <div class="vitals-grid">
      ${v.map(vital => `
        <div class="vital-card">
          <label>${vital.label}</label>
          <div class="vital-value">${vital.value}<span> ${vital.unit}</span></div>
          <div style="font-size:0.72rem;color:${vital.color};margin-top:4px;">● ${vital.status.toUpperCase()}</div>
          <div class="vital-bar">
            <div class="vital-bar-fill" style="width:${vital.percent}%;background:${vital.color};"></div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderHistoryConditions(el) {
  const c = NEBULA_DATA.patientHistory.conditions;
  el.innerHTML = `
    <h3 style="font-family:var(--font-display);font-weight:700;margin-bottom:20px;">Medical Conditions</h3>
    ${c.map(cond => `
      <div class="vital-card" style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div>
            <div style="font-weight:700;font-size:0.95rem;margin-bottom:4px;">${cond.name}</div>
            <div style="font-size:0.75rem;color:var(--text-muted);font-family:var(--font-mono);">ICD: ${cond.icd} · Diagnosed: ${cond.diagnosed}</div>
            <div style="font-size:0.8rem;color:var(--text-secondary);margin-top:6px;">💊 ${cond.medication}</div>
          </div>
          <span style="font-size:0.72rem;padding:3px 10px;border-radius:10px;${cond.status === 'Managed' ? 'background:rgba(0,230,118,0.1);color:#00e676;' : cond.status === 'Resolved' ? 'background:rgba(0,102,255,0.1);color:#0066ff;' : 'background:rgba(240,192,64,0.1);color:#f0c040;'}">${cond.status}</span>
        </div>
      </div>
    `).join('')}
  `;
}

function renderHistoryLab(el) {
  const l = NEBULA_DATA.patientHistory.labResults;
  el.innerHTML = `
    <h3 style="font-family:var(--font-display);font-weight:700;margin-bottom:20px;">Lab Results</h3>
    <table class="lab-table">
      <thead>
        <tr>
          <th>Test</th><th>Date</th><th>Result</th><th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${l.map(row => `
          <tr>
            <td>${row.test}</td>
            <td style="color:var(--text-muted);font-size:0.82rem;">${row.date}</td>
            <td style="font-family:var(--font-mono);font-size:0.85rem;">${row.result}</td>
            <td><span class="lab-status ${row.status}">${capitalise(row.status)}</span></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function renderAddRecord(el) {
  el.innerHTML = `
    <h3 style="font-family:var(--font-display);font-weight:700;margin-bottom:20px;">Add Health Record</h3>
    <div class="form-group"><label>Record Type</label>
      <select class="styled-select" id="recordType">
        <option>Diagnosis</option><option>Lab Result</option><option>Vital Sign</option><option>Vaccination</option><option>Surgery</option>
      </select>
    </div>
    <div class="form-group"><label>Record Title</label>
      <input type="text" class="styled-input" id="recordTitle" placeholder="e.g. Blood glucose test" />
    </div>
    <div class="form-row">
      <div class="form-group"><label>Date</label><input type="date" class="styled-input" id="recordDate" /></div>
      <div class="form-group"><label>Result / Value</label><input type="text" class="styled-input" id="recordValue" placeholder="e.g. 95 mg/dL" /></div>
    </div>
    <div class="form-group"><label>Notes</label>
      <textarea class="styled-textarea" id="recordNotes" placeholder="Additional information..."></textarea>
    </div>
    <button class="btn-primary" style="width:100%;" onclick="saveRecord()">💾 Save Record</button>
  `;
}

function saveRecord() {
  showToast('✅', 'Health record saved successfully');
  setTimeout(() => renderHistory('overview'), 500);
}

// ===== DRUG REMINDER =====
function initSampleDrugs() {
  state.drugs = [
    { id: 1, name: 'Lisinopril 10mg', dose: '1 tablet', freq: 'Once daily', times: ['08:00'], notes: 'Take in the morning', icon: '💊' },
    { id: 2, name: 'Cetirizine 10mg', dose: '1 tablet', freq: 'Once daily', times: ['09:00'], notes: 'For allergy symptoms', icon: '💊' },
    { id: 3, name: 'Vitamin D3 2000IU', dose: '2 capsules', freq: 'Once daily', times: ['12:00'], notes: 'Take with meal', icon: '🌟' }
  ];
  renderDrugs();
}

function addDrugTime() {
  const container = document.getElementById('drugTimes');
  const input = document.createElement('input');
  input.type = 'time';
  input.className = 'styled-input time-input';
  input.value = '12:00';
  container.appendChild(input);
}

function addDrug() {
  const name = document.getElementById('drugName').value.trim();
  const dose = document.getElementById('drugDose').value.trim();
  const freq = document.getElementById('drugFreq').value;
  const notes = document.getElementById('drugNotes').value.trim();
  const timeInputs = document.querySelectorAll('#drugTimes .time-input');
  const times = Array.from(timeInputs).map(i => i.value).filter(Boolean);

  if (!name || !dose) {
    showToast('⚠️', 'Please fill in drug name and dosage');
    return;
  }
  const drug = { id: Date.now(), name, dose, freq, times, notes, icon: '💊' };
  state.drugs.push(drug);
  renderDrugs();
  showToast('💊', `${name} added to medication list`);
  document.getElementById('drugName').value = '';
  document.getElementById('drugDose').value = '';
  document.getElementById('drugNotes').value = '';
}

function renderDrugs() {
  const list = document.getElementById('drugList');
  if (!list) return;
  if (state.drugs.length === 0) {
    list.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:40px;">No medications added yet</div>`;
    updateDrugProgress();
    return;
  }
  list.innerHTML = state.drugs.map(drug => {
    const taken = state.drugsTakenToday.has(drug.id);
    return `
      <div class="drug-item" id="drug-${drug.id}">
        <div class="drug-icon">${drug.icon}</div>
        <div class="drug-info">
          <strong>${drug.name}</strong>
          <small>${drug.dose} · ${drug.freq}</small>
          ${drug.notes ? `<small style="color:var(--accent-cyan);">📌 ${drug.notes}</small>` : ''}
          <div class="drug-times-list">
            ${drug.times.map(t => `<span class="drug-time-chip">⏰ ${formatTime(t)}</span>`).join('')}
          </div>
        </div>
        <button class="drug-check-btn ${taken ? 'taken' : ''}" onclick="toggleDrugTaken(${drug.id})" title="${taken ? 'Mark as not taken' : 'Mark as taken'}">
          ${taken ? '✓' : '○'}
        </button>
        <button class="drug-delete-btn" onclick="deleteDrug(${drug.id})" title="Remove">🗑</button>
      </div>
    `;
  }).join('');
  updateDrugProgress();
}

function toggleDrugTaken(id) {
  if (state.drugsTakenToday.has(id)) state.drugsTakenToday.delete(id);
  else state.drugsTakenToday.add(id);
  renderDrugs();
  if (state.drugsTakenToday.has(id)) showToast('✅', 'Medication marked as taken!');
}

function deleteDrug(id) {
  state.drugs = state.drugs.filter(d => d.id !== id);
  state.drugsTakenToday.delete(id);
  renderDrugs();
  showToast('🗑', 'Medication removed');
}

function updateDrugProgress() {
  const total = state.drugs.length;
  const taken = state.drugsTakenToday.size;
  const pct = total > 0 ? (taken / total) * 100 : 0;
  const el1 = document.getElementById('drugTaken');
  const el2 = document.getElementById('drugTotal');
  const bar = document.getElementById('drugProgressBar');
  if (el1) el1.textContent = taken;
  if (el2) el2.textContent = total;
  if (bar) bar.style.width = pct + '%';
}

// ===== RECOMMENDATIONS =====
function renderRecommendations() {
  const grid = document.getElementById('recsGrid');
  if (!grid) return;
  grid.innerHTML = NEBULA_DATA.recommendations.map(rec => `
    <div class="rec-card reveal">
      <span class="rec-type ${rec.type}">${capitalise(rec.type)}</span>
      <h4>${rec.icon} ${rec.title}</h4>
      <p>${rec.desc}</p>
    </div>
  `).join('');
  setTimeout(initScrollReveal, 100);
}

// ===== EMERGENCY =====
function triggerEmergency() {
  const banner = document.getElementById('emergency-banner');
  const text = document.getElementById('emergency-text');
  text.textContent = `🚨 SOS ACTIVATED — Notifying emergency contacts & nearest hospitals at ${new Date().toLocaleTimeString()}`;
  banner.classList.remove('hidden');
  showToast('🚨', 'Emergency SOS activated! Help is on the way.');
  // Auto-dismiss after 15 seconds
  setTimeout(() => banner.classList.add('hidden'), 15000);
}

function dismissEmergency() {
  document.getElementById('emergency-banner').classList.add('hidden');
}

// ===== TOAST =====
function showToast(icon, msg, duration = 3000) {
  const toast = document.getElementById('toast');
  const toastIcon = document.getElementById('toastIcon');
  const toastMsg = document.getElementById('toastMsg');
  toastIcon.textContent = icon;
  toastMsg.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.add('hidden'), duration);
}

// ===== HELPERS =====
function capitalise(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch { return dateStr; }
}

function formatTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeDoctorModal();
    const chat = document.getElementById('aiChatWidget');
    if (chat && !chat.classList.contains('hidden')) toggleAIChat();
  }
});