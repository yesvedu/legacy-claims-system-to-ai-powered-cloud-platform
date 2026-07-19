const demoClaims = [
  { id: 1, claimant_name: 'Alice Brown', incident_type: 'Accident', claim_amount: 3200, risk_score: 62, status: 'Approved' },
  { id: 2, claimant_name: 'John Smith', incident_type: 'Medical', claim_amount: 7800, risk_score: 84, status: 'Review' },
  { id: 3, claimant_name: 'Sara Kim', incident_type: 'Property', claim_amount: 1500, risk_score: 45, status: 'Submitted' }
];

const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');
const loginArea = document.getElementById('loginArea');
const dashboardArea = document.getElementById('dashboardArea');
const claimForm = document.getElementById('claimForm');
const claimMessage = document.getElementById('claimMessage');
const homeArea = document.getElementById('homeArea');

function showSection(sectionId) {
  if (!homeArea || !loginArea || !dashboardArea) return;

  homeArea.classList.add('hidden');
  loginArea.classList.add('hidden');
  dashboardArea.classList.add('hidden');

  if (sectionId === 'homeArea') {
    homeArea.classList.remove('hidden');
  } else if (sectionId === 'dashboardArea') {
    dashboardArea.classList.remove('hidden');
  }
}

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === 'admin123') {
      if (loginArea) loginArea.classList.add('hidden');
      if (homeArea) homeArea.classList.add('hidden');
      if (dashboardArea) dashboardArea.classList.remove('hidden');
      renderDashboard();
    } else if (loginMessage) {
      loginMessage.textContent = 'Invalid username or password';
    }
  });
}

if (claimForm) {
  claimForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newClaim = {
      id: demoClaims.length + 1,
      claimant_name: document.getElementById('claimantName').value,
      incident_type: document.getElementById('incidentType').value,
      claim_amount: Number(document.getElementById('claimAmount').value),
      risk_score: 55,
      status: 'Submitted'
    };
    demoClaims.push(newClaim);
    claimForm.reset();
    if (claimMessage) claimMessage.textContent = 'Claim submitted successfully!';
    renderDashboard();
  });
}

function renderDashboard() {
  const totalClaimsEl = document.getElementById('totalClaims');
  const submittedCountEl = document.getElementById('submittedCount');
  const approvedCountEl = document.getElementById('approvedCount');
  const highRiskCountEl = document.getElementById('highRiskCount');
  const tbody = document.getElementById('claimsTableBody');

  if (!totalClaimsEl || !submittedCountEl || !approvedCountEl || !highRiskCountEl || !tbody) return;

  totalClaimsEl.textContent = demoClaims.length;
  submittedCountEl.textContent = demoClaims.filter(c => c.status === 'Submitted').length;
  approvedCountEl.textContent = demoClaims.filter(c => c.status === 'Approved').length;
  highRiskCountEl.textContent = demoClaims.filter(c => c.risk_score >= 70).length;

  tbody.innerHTML = '';
  demoClaims.forEach(claim => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>#${claim.id}</td><td>${claim.claimant_name}</td><td>${claim.incident_type}</td><td>$${claim.claim_amount}</td><td>${claim.risk_score}%</td><td>${claim.status}</td>`;
    tbody.appendChild(tr);
  });
}
