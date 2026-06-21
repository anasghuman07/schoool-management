/* ── Shared Data Store v2 ── */

const DB = {
  students: [
    { id:'S001', name:'Ahmed Raza',     father:'Raza Khan',      class:'9', section:'A', rollNo:'101', phone:'0300-1234567', email:'ahmed@gmail.com',  dob:'2009-03-15', address:'House 12, Block-B, Karachi', gender:'Male',   status:'active', admissionDate:'2022-04-01' },
    { id:'S002', name:'Fatima Malik',   father:'Asif Malik',     class:'9', section:'B', rollNo:'102', phone:'0311-9876543', email:'fatima@gmail.com', dob:'2009-07-22', address:'Flat 5, Garden East, Karachi', gender:'Female', status:'active', admissionDate:'2022-04-01' },
    { id:'S003', name:'Usman Tariq',    father:'Tariq Farooq',   class:'10',section:'A', rollNo:'103', phone:'0321-4455667', email:'usman@gmail.com',  dob:'2008-11-10', address:'Lane 3, PECHS, Karachi',     gender:'Male',   status:'active', admissionDate:'2021-04-01' },
    { id:'S004', name:'Zara Siddiqui',  father:'Imran Siddiqui', class:'8', section:'C', rollNo:'104', phone:'0333-7788990', email:'zara@gmail.com',   dob:'2010-01-05', address:'Sector 5, North Karachi',    gender:'Female', status:'active', admissionDate:'2023-04-01' },
    { id:'S005', name:'Ali Hassan',     father:'Hassan Bashir',  class:'7', section:'A', rollNo:'105', phone:'0345-1122334', email:'ali@gmail.com',    dob:'2011-06-18', address:'Block-9, Federal B Area',    gender:'Male',   status:'active', admissionDate:'2023-04-01' },
    { id:'S006', name:'Aisha Kamran',   father:'Kamran Ali',     class:'10',section:'B', rollNo:'106', phone:'0300-9988776', email:'aisha@gmail.com',  dob:'2008-09-30', address:'DHA Phase 2, Karachi',       gender:'Female', status:'active', admissionDate:'2021-04-01' },
    { id:'S007', name:'Hassan Mehmood', father:'Mehmood Khan',   class:'6', section:'A', rollNo:'107', phone:'0315-6677889', email:'hassan@gmail.com', dob:'2012-03-12', address:'Gulistan-e-Jauhar, Block 7', gender:'Male',   status:'active', admissionDate:'2024-04-01' },
    { id:'S008', name:'Hira Nadeem',    father:'Nadeem Iqbal',   class:'8', section:'A', rollNo:'108', phone:'0321-5544332', email:'hira@gmail.com',   dob:'2010-12-01', address:'North Nazimabad, Block H',   gender:'Female', status:'inactive',admissionDate:'2023-04-01' },
  ],
  teachers: [
    { id:'T001', name:'Mr. Bilal Hussain',  subject:'Mathematics',      classes:'9,10', phone:'0300-1112222', email:'bilal@alnoor.edu.pk',  qualification:'MSc Mathematics', joinDate:'2015-08-01', salary:'75000', status:'active' },
    { id:'T002', name:'Ms. Saima Rafiq',    subject:'English Language',  classes:'6,7',  phone:'0311-3334444', email:'saima@alnoor.edu.pk',  qualification:'MA English',      joinDate:'2017-01-15', salary:'65000', status:'active' },
    { id:'T003', name:'Mr. Imran Chaudhry', subject:'Physics',           classes:'9,10', phone:'0321-5556666', email:'imran@alnoor.edu.pk',  qualification:'MSc Physics',     joinDate:'2016-03-01', salary:'72000', status:'active' },
    { id:'T004', name:'Ms. Nadia Khan',     subject:'Biology',           classes:'9,10', phone:'0333-7778888', email:'nadia@alnoor.edu.pk',  qualification:'MSc Biology',     joinDate:'2019-08-01', salary:'68000', status:'active' },
    { id:'T005', name:'Mr. Asad Ali',       subject:'Urdu Literature',   classes:'6,7,8',phone:'0345-9990001', email:'asad@alnoor.edu.pk',   qualification:'MA Urdu',         joinDate:'2018-02-01', salary:'60000', status:'active' },
    { id:'T006', name:'Ms. Fariha Sheikh',  subject:'Chemistry',         classes:'9,10', phone:'0321-2223333', email:'fariha@alnoor.edu.pk', qualification:'MSc Chemistry',   joinDate:'2020-08-01', salary:'70000', status:'active' },
  ],
  fees: [
    { id:'F001', studentId:'S001', month:'June 2025',  amount:4500, paid:4500, status:'paid',    payDate:'2025-06-02', method:'Cash' },
    { id:'F002', studentId:'S002', month:'June 2025',  amount:4500, paid:4500, status:'paid',    payDate:'2025-06-04', method:'Online' },
    { id:'F003', studentId:'S003', month:'June 2025',  amount:5000, paid:2500, status:'partial', payDate:'2025-06-08', method:'Cash' },
    { id:'F004', studentId:'S004', month:'June 2025',  amount:4000, paid:0,    status:'unpaid',  payDate:null,         method:null },
    { id:'F005', studentId:'S005', month:'June 2025',  amount:3500, paid:3500, status:'paid',    payDate:'2025-06-01', method:'Bank Transfer' },
    { id:'F006', studentId:'S006', month:'June 2025',  amount:5000, paid:5000, status:'paid',    payDate:'2025-06-03', method:'Online' },
    { id:'F007', studentId:'S007', month:'June 2025',  amount:3500, paid:0,    status:'unpaid',  payDate:null,         method:null },
    { id:'F008', studentId:'S001', month:'May 2025',   amount:4500, paid:4500, status:'paid',    payDate:'2025-05-03', method:'Cash' },
    { id:'F009', studentId:'S002', month:'May 2025',   amount:4500, paid:4500, status:'paid',    payDate:'2025-05-05', method:'Online' },
  ],
  attendance: [],
  results: [],
};

const DEFAULT_USERS = [
  { name:'Dr. Tariq Mehmood', email:'admin@alnoor.edu.pk',     password:'Admin@123',    role:'admin',     initials:'TM' },
  { name:'Mrs. Sadia Iqbal',  email:'principal@alnoor.edu.pk', password:'Principal@1',  role:'principal', initials:'SI' },
  { name:'Mr. Bilal Hussain', email:'teacher@alnoor.edu.pk',   password:'Teacher@1',    role:'teacher',   initials:'BH' },
  { name:'Ms. Rabia Naz',     email:'accounts@alnoor.edu.pk',  password:'Accounts@1',   role:'accounts',  initials:'RN' },
];

/* ── Persistence ── */
function loadDB() {
  try {
    const saved = localStorage.getItem('an_db_v2');
    if (saved) Object.assign(DB, JSON.parse(saved));
  } catch(e) { console.warn('DB load error', e); }
}
function saveDB() {
  localStorage.setItem('an_db_v2', JSON.stringify(DB));
}
function resetDB() {
  ['an_db_v2','an_settings'].forEach(k => localStorage.removeItem(k));
  location.reload();
}

/* ── User Management ── */
function getUsers() {
  const raw = localStorage.getItem('an_users_v2');
  return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(DEFAULT_USERS));
}
function saveUsers(users) {
  localStorage.setItem('an_users_v2', JSON.stringify(users));
}

/* ── Session ── */
function getSession() {
  const raw = localStorage.getItem('an_session') || sessionStorage.getItem('an_session');
  return raw ? JSON.parse(raw) : null;
}
function requireAuth() {
  const s = getSession();
  if (!s) { window.location.href = '../index.html'; return null; }
  return s;
}
function logout() {
  localStorage.removeItem('an_session');
  sessionStorage.removeItem('an_session');
  window.location.href = '../index.html';
}

/* ── Helpers ── */
function genId(prefix, list) {
  const nums = list.map(i => parseInt(i.id.replace(prefix,''),10)).filter(n=>!isNaN(n));
  const next  = nums.length ? Math.max(...nums)+1 : 1;
  return prefix + String(next).padStart(3,'0');
}

const CLASSES  = ['6','7','8','9','10'];
const SECTIONS = ['A','B','C','D'];
let FEE_STRUCT = { '6':3500,'7':3500,'8':4000,'9':4500,'10':5000 };

function loadFeeStruct() {
  const raw = localStorage.getItem('an_fee_struct');
  if (raw) FEE_STRUCT = JSON.parse(raw);
}

/* ── Toast ── */
function showToast(msg, type='success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success:'✅', error:'❌', info:'ℹ️', warning:'⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${icons[type]||'•'}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity='0'; toast.style.transition='opacity 0.3s'; setTimeout(()=>toast.remove(),300); }, 3200);
}

/* ── Confirm Dialog ── */
function confirmDialog(title, msg, onConfirm, danger=true) {
  const existing = document.getElementById('confirm-modal');
  if (existing) existing.remove();
  const html = `
    <div class="modal-backdrop" id="confirm-modal">
      <div class="modal confirm-dialog">
        <div class="modal-body" style="text-align:center;padding:32px 28px">
          <div class="confirm-icon ${danger?'confirm-icon-danger':''}" style="${!danger?'background:var(--info-bg);color:var(--info)':''}">
            ${danger?'🗑️':'❓'}
          </div>
          <h3 style="font-size:1.05rem;margin-bottom:8px">${title}</h3>
          <p style="font-size:0.875rem;color:var(--text-muted)">${msg}</p>
        </div>
        <div class="modal-footer" style="justify-content:center">
          <button class="btn btn-outline" onclick="document.getElementById('confirm-modal').remove()">Cancel</button>
          <button class="btn ${danger?'btn-danger':'btn-primary'}" id="confirm-ok">${danger?'Yes, Delete':'Confirm'}</button>
        </div>
      </div>
    </div>`;
  document.body.insertAdjacentHTML('beforeend', html);
  document.getElementById('confirm-ok').onclick = () => {
    document.getElementById('confirm-modal').remove();
    onConfirm();
  };
}

/* ── Sidebar builder (shared) ── */
function buildSidebar(activePage, session) {
  const isAdmin = ['admin','principal'].includes(session.role);
  const canFees = ['admin','principal','accounts'].includes(session.role);
  return `
    <div class="sidebar-brand">
      <div class="s-logo">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2L19 7V15L11 20L3 15V7L11 2Z" stroke="#1a3a5c" stroke-width="1.8" fill="none"/>
          <circle cx="11" cy="11" r="2.5" fill="#1a3a5c"/>
        </svg>
      </div>
      <div><div class="s-name">Al-Noor Institute</div><div class="s-sub">Management System</div></div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section">Main</div>
      <a href="dashboard.html" class="nav-item ${activePage==='dashboard'?'active':''}"><span class="nav-icon">🏠</span>Dashboard</a>
      <div class="nav-section">Students</div>
      <a href="students.html" class="nav-item ${activePage==='students'?'active':''}"><span class="nav-icon">🎓</span>All Students</a>
      <a href="attendance.html" class="nav-item ${activePage==='attendance'?'active':''}"><span class="nav-icon">✅</span>Attendance</a>
      <a href="results.html" class="nav-item ${activePage==='results'?'active':''}"><span class="nav-icon">📝</span>Results / Exams</a>
      <div class="nav-section">Staff</div>
      <a href="teachers.html" class="nav-item ${activePage==='teachers'?'active':''}"><span class="nav-icon">👩‍🏫</span>Teachers</a>
      <div class="nav-section">Finance</div>
      ${canFees?`<a href="fees.html" class="nav-item ${activePage==='fees'?'active':''}"><span class="nav-icon">💰</span>Fee Records</a>`:''}
      ${isAdmin?`<div class="nav-section">System</div>
      <a href="admin.html" class="nav-item ${activePage==='admin'?'active':''}"><span class="nav-icon">⚙️</span>Admin Control</a>`:''}
    </nav>
    <div class="sidebar-footer">
      <div class="user-avatar">${session.initials||'??'}</div>
      <div class="user-info">
        <div class="uname">${session.name}</div>
        <div class="urole">${session.role.charAt(0).toUpperCase()+session.role.slice(1)}</div>
      </div>
      <button class="logout-btn" onclick="logout()" title="Sign out">⏻</button>
    </div>`;
}

loadDB();
loadFeeStruct();
