(() => {
  const DATA = window.ABC_EBV_DATA;

  const nav = document.getElementById('nav');
  const pageTitle = document.getElementById('pageTitle');
  const pageSub = document.getElementById('pageSub');

  const memberIdInput = document.getElementById('memberIdInput');
  const providerNpiInput = document.getElementById('providerNpiInput');
  const callerNameInput = document.getElementById('callerNameInput');
  const callerRoleSelect = document.getElementById('callerRoleSelect');
  const callerPhoneInput = document.getElementById('callerPhoneInput');
  const searchBtn = document.getElementById('searchBtn');
  const demoBtn = document.getElementById('demoBtn');
  const memberSummary = document.getElementById('memberSummary');

  const resetBtn = document.getElementById('resetBtn');
  const openHipaaBtn = document.getElementById('openHipaaBtn');

  const hipaaBadge = document.getElementById('hipaaBadge');
  const eligBadge = document.getElementById('eligBadge');
  const benBadge = document.getElementById('benBadge');

  const payerLine = document.getElementById('payerLine');
  const sessionStatus = document.getElementById('sessionStatus');

  const callRefInput = document.getElementById('callRefInput');
  const hipaaVerifiedChk = document.getElementById('hipaaVerifiedChk');
  const completeHipaaBtn = document.getElementById('completeHipaaBtn');

  const eligKv = document.getElementById('eligKv');
  const accKv = document.getElementById('accKv');
  const eligStatusPill = document.getElementById('eligStatusPill');
  const benefitsTableBody = document.querySelector('#benefitsTable tbody');

  const authSearch = document.getElementById('authSearch');
  const authFilter = document.getElementById('authFilter');
  const authTableBody = document.querySelector('#authTable tbody');

  const providerLookupInput = document.getElementById('providerLookupInput');
  const providerLookupBtn = document.getElementById('providerLookupBtn');
  const useSearchNpiBtn = document.getElementById('useSearchNpiBtn');
  const providerLookupResult = document.getElementById('providerLookupResult');
  const providerTableBody = document.querySelector('#providerTable tbody');

  const hipaaModal = document.getElementById('hipaaModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const goHipaaBtn = document.getElementById('goHipaaBtn');
  const stayBtn = document.getElementById('stayBtn');

  const views = [
    { id: 'home', title: 'Member Search', sub: 'Search by Member ID to begin. Then complete HIPAA Verification to access PHI.' },
    { id: 'hipaa', title: 'HIPAA Verification', sub: 'Confirm HIPAA verification completion to unlock Eligibility and Benefits.' },
    { id: 'eligibility', title: 'Eligibility', sub: 'Eligibility dates, plan year, PCP/referral and accumulators for the selected member.' },
    { id: 'benefits', title: 'Benefits', sub: 'Service-level benefits (INN vs OON) + prior authorization requirements.' },
    { id: 'provider-network', title: 'Provider Network', sub: 'Check if a provider is In-Network or Out-of-Network using the NPI.' },
    { id: 'auth', title: 'Auth Code Lookup', sub: 'Search CPT/HCPCS codes and view whether prior authorization is required.' }
  ];

  const state = {
    selectedMemberId: null,
    selectedPatient: null,
    hipaaVerified: false,
    callRef: null,
    context: {
      providerNpi: '',
      callerName: '',
      callerRole: '',
      callerPhone: ''
    }
  };

  function randRef() {
    const t = Date.now().toString(36).toUpperCase();
    const r = Math.random().toString(36).slice(2, 7).toUpperCase();
    return `CALL-${t}-${r}`;
  }

  function setPayerLine() {
    payerLine.textContent = `${DATA.payer.name} • ${DATA.payer.planType} • Plan Year ${DATA.payer.planYear}`;
  }

  function setSessionStatus() {
    sessionStatus.textContent = state.hipaaVerified
      ? `Session: Verified (${state.callRef})`
      : 'Session: Not Verified';

    hipaaBadge.textContent = state.hipaaVerified ? 'Verified' : 'Locked';
    hipaaBadge.className = 'badge ' + (state.hipaaVerified ? 'ok' : 'lock');

    eligBadge.className = 'badge ' + (state.hipaaVerified ? '' : 'lock');
    benBadge.className = 'badge ' + (state.hipaaVerified ? '' : 'lock');

    eligBadge.textContent = state.hipaaVerified ? 'Open' : 'Locked';
    benBadge.textContent = state.hipaaVerified ? 'Open' : 'Locked';
  }

  function showView(id) {
    if ((id === 'eligibility' || id === 'benefits') && !state.selectedPatient) {
      openModal();
      id = 'home';
    }
    if ((id === 'eligibility' || id === 'benefits') && state.selectedPatient && !state.hipaaVerified) {
      openModal();
      id = 'hipaa';
    }

    document.querySelectorAll('.view').forEach(v => (v.style.display = 'none'));
    const viewEl = document.getElementById(`view-${id}`);
    if (viewEl) viewEl.style.display = '';

    nav.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.view === id));

    const meta = views.find(v => v.id === id);
    pageTitle.textContent = meta?.title ?? 'Portal';
    pageSub.textContent = meta?.sub ?? '';

    if (id === 'eligibility') renderEligibility();
    if (id === 'benefits') renderBenefits();
    if (id === 'auth') renderAuth();
    if (id === 'provider-network') {
      renderProviderTable();
      providerLookupResult.innerHTML = '';
    }
  }

  function openModal() {
    hipaaModal.style.display = 'flex';
  }

  function closeModal() {
    hipaaModal.style.display = 'none';
  }

  function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, m => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[m]));
  }

  function renderMemberSummary() {
    const p = state.selectedPatient;
    memberSummary.innerHTML = '';
    if (!p) {
      memberSummary.innerHTML = `
        <div class="item"><div class="k">Member</div><div class="v">—</div></div>
        <div class="item"><div class="k">DOB</div><div class="v">—</div></div>
        <div class="item"><div class="k">Member ID</div><div class="v">—</div></div>
        <div class="item"><div class="k">Status</div><div class="v">—</div></div>
      `;
      return;
    }
    memberSummary.innerHTML = `
      <div class="item"><div class="k">Member</div><div class="v">${escapeHtml(p.name)}</div></div>
      <div class="item"><div class="k">DOB</div><div class="v">${escapeHtml(p.dob)}</div></div>
      <div class="item"><div class="k">Member ID</div><div class="v">${escapeHtml(p.memberId)}</div></div>
      <div class="item"><div class="k">Status</div><div class="v">${escapeHtml(p.eligibility.status)}</div></div>
    `;
  }

  function renderEligibility() {
    const p = state.selectedPatient;
    if (!p) return;

    eligStatusPill.textContent = p.eligibility.status || '—';
    eligStatusPill.className = 'pill ok';

    const entries = [
      ['Coverage Effective Date', p.eligibility.effective],
      ['Termination Date', p.eligibility.termination],
      ['Plan Year', p.eligibility.planYear],
      ['Relationship', p.relationship],
      ['PCP on File', p.eligibility.pcp],
      ['Referral Required', p.eligibility.referralRequired]
    ];

    if (p.eligibility.cob) entries.push(['COB', p.eligibility.cob]);

    eligKv.innerHTML = entries.map(([k, v]) => `
      <div class="item">
        <div class="k">${escapeHtml(k)}</div>
        <div class="v">${escapeHtml(v ?? '—')}</div>
      </div>
    `).join('');

    accKv.innerHTML = Object.entries(p.accumulators).map(([k, v]) => `
      <div class="item">
        <div class="k">${escapeHtml(k)}</div>
        <div class="v">${escapeHtml(v)}</div>
      </div>
    `).join('');
  }

  function formatBenefitBlock(obj) {
    const rows = [];
    if (obj.Copay) rows.push(`<b>Copay:</b> ${escapeHtml(obj.Copay)}`);
    if (obj.Deductible) rows.push(`<b>Deductible:</b> ${escapeHtml(obj.Deductible)}`);
    if (obj.Coinsurance) rows.push(`<b>Coinsurance:</b> ${escapeHtml(obj.Coinsurance)}`);
    return rows.join('<br/>');
  }

  function renderBenefits() {
    const p = state.selectedPatient;
    if (!p) return;

    benefitsTableBody.innerHTML = p.benefits.map(b => `
      <tr>
        <td><b>${escapeHtml(b.service)}</b></td>
        <td>${formatBenefitBlock(b.inn)}</td>
        <td>${formatBenefitBlock(b.oon)}</td>
        <td>${escapeHtml(b.auth)}</td>
      </tr>
    `).join('');
  }

  function renderAuth() {
    const q = (authSearch.value || '').trim().toLowerCase();
    const f = authFilter.value;

    const rows = DATA.authCodes.filter(r => {
      const hit = !q || r.code.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q);
      if (!hit) return false;
      if (f === 'required') return r.auth === true;
      if (f === 'not_required') return r.auth === false;
      return true;
    });

    authTableBody.innerHTML = rows.map(r => `
      <tr>
        <td><b>${escapeHtml(r.code)}</b></td>
        <td>${escapeHtml(r.desc)}</td>
        <td>${r.auth ? `<span class="pill warn">Yes</span>` : `<span class="pill no">No</span>`}</td>
      </tr>
    `).join('');
  }

  function renderProviderTable() {
    providerTableBody.innerHTML = DATA.providers.map(r => `
      <tr>
        <td>${escapeHtml(r.provider)}</td>
        <td><b>${escapeHtml(r.npi)}</b></td>
        <td>${escapeHtml(r.department)}</td>
        <td>${escapeHtml(r.specialization)}</td>
        <td>${r.networkStatus === 'In-Network'
          ? '<span class="pill ok">In-Network</span>'
          : '<span class="pill warn">Out-of-Network</span>'}
        </td>
      </tr>
    `).join('');
  }

  function lookupProviderByNpi() {
    const npi = (providerLookupInput?.value || '').trim();
    providerLookupResult.innerHTML = '';

    if (!npi) {
      alert('Enter an NPI.');
      return;
    }

    const found = DATA.providers.find(p => p.npi === npi);

    if (!found) {
      providerLookupResult.innerHTML = `
        <div class="item">
          <div class="k">Result</div>
          <div class="v">No provider found for NPI ${escapeHtml(npi)}. Treat as Out-of-Network unless separately validated.</div>
        </div>
      `;
      return;
    }

    providerLookupResult.innerHTML = `
      <div class="item">
        <div class="k">Provider</div>
        <div class="v">${escapeHtml(found.provider)}</div>
      </div>
      <div class="item">
        <div class="k">NPI</div>
        <div class="v">${escapeHtml(found.npi)}</div>
      </div>
      <div class="item">
        <div class="k">Department</div>
        <div class="v">${escapeHtml(found.department)}</div>
      </div>
      <div class="item">
        <div class="k">Specialization</div>
        <div class="v">${escapeHtml(found.specialization)}</div>
      </div>
      <div class="item">
        <div class="k">Network Status</div>
        <div class="v">${found.networkStatus === 'In-Network'
          ? '<span class="pill ok">In-Network</span>'
          : '<span class="pill warn">Out-of-Network</span>'}
        </div>
      </div>
    `;
  }

  function setSelectedPatientByMemberId(memberId) {
    const p = DATA.patients.find(x => x.memberId === memberId);
    state.selectedMemberId = memberId;
    state.selectedPatient = p || null;
    renderMemberSummary();

    if (!p) {
      alert('Member not found in training dataset.');
      return false;
    }

    state.hipaaVerified = false;
    state.callRef = randRef();
    callRefInput.value = state.callRef;

    if (hipaaVerifiedChk) hipaaVerifiedChk.checked = false;

    setSessionStatus();
    return true;
  }

  function resetSession() {
    state.selectedMemberId = null;
    state.selectedPatient = null;
    state.hipaaVerified = false;
    state.callRef = null;

    memberIdInput.value = '';
    providerNpiInput.value = '';
    callerNameInput.value = '';
    callerRoleSelect.value = 'Billing Office';
    if (callerPhoneInput) callerPhoneInput.value = '';

    callRefInput.value = randRef();
    if (hipaaVerifiedChk) hipaaVerifiedChk.checked = false;
    if (providerLookupInput) providerLookupInput.value = '';
    if (providerLookupResult) providerLookupResult.innerHTML = '';

    renderMemberSummary();
    setSessionStatus();
    showView('home');
  }

  nav.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-view]');
    if (!btn) return;
    showView(btn.dataset.view);
  });

  searchBtn.addEventListener('click', () => {
    const memberId = memberIdInput.value.trim();
    if (!memberId) {
      alert('Enter a Member ID.');
      return;
    }
    setSelectedPatientByMemberId(memberId);
  });

  demoBtn.addEventListener('click', () => {
    memberIdInput.value = DATA.patients[0].memberId;
    setSelectedPatientByMemberId(DATA.patients[0].memberId);
  });

  openHipaaBtn.addEventListener('click', () => showView('hipaa'));

  completeHipaaBtn.addEventListener('click', () => {
    if (!state.selectedPatient) {
      alert('Select a member first.');
      showView('home');
      return;
    }

    const phone = callerPhoneInput?.value.trim();
    if (!phone) {
      alert('Caller call-back number is required before completing HIPAA verification.');
      showView('home');
      return;
    }

    state.context.callerPhone = phone;
    state.context.providerNpi = providerNpiInput?.value.trim() || '';
    state.context.callerName = callerNameInput?.value.trim() || '';
    state.context.callerRole = callerRoleSelect?.value || '';

    if (!hipaaVerifiedChk || !hipaaVerifiedChk.checked) {
      alert('Please confirm HIPAA verification.');
      return;
    }

    state.hipaaVerified = true;
    state.callRef = randRef();
    callRefInput.value = state.callRef;

    setSessionStatus();
    showView('eligibility');
  });

  providerLookupBtn.addEventListener('click', lookupProviderByNpi);

  useSearchNpiBtn.addEventListener('click', () => {
    const npi = providerNpiInput?.value.trim();
    if (!npi) {
      alert('No Provider NPI found in Member Search.');
      return;
    }
    providerLookupInput.value = npi;
    lookupProviderByNpi();
  });

  resetBtn.addEventListener('click', resetSession);

  authSearch.addEventListener('input', renderAuth);
  authFilter.addEventListener('change', renderAuth);

  closeModalBtn.addEventListener('click', closeModal);
  stayBtn.addEventListener('click', closeModal);
  goHipaaBtn.addEventListener('click', () => {
    closeModal();
    showView('hipaa');
  });

  setPayerLine();
  callRefInput.value = randRef();
  renderMemberSummary();
  setSessionStatus();
  renderAuth();
  renderProviderTable();
})();
