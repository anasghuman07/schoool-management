/* ── Auth logic v2 ── */
const toggleBtn = document.getElementById('toggle-pw');
const pwInput   = document.getElementById('password');

if(toggleBtn && pwInput){
  toggleBtn.addEventListener('click',()=>{
    const isText = pwInput.type==='text';
    pwInput.type = isText?'password':'text';
    toggleBtn.textContent = isText?'Show':'Hide';
  });
}

const loginForm = document.getElementById('login-form');
if(loginForm){
  loginForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const errorBox = document.getElementById('login-error');
    const btn      = document.getElementById('login-btn');
    errorBox.style.display='none';
    const email    = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    btn.disabled=true; btn.textContent='Signing in…';
    setTimeout(()=>{
      const raw   = localStorage.getItem('an_users_v2');
      const users = raw ? JSON.parse(raw) : [
        {name:'Dr. Tariq Mehmood',email:'admin@alnoor.edu.pk',    password:'Admin@123',   role:'admin',     initials:'TM'},
        {name:'Mrs. Sadia Iqbal', email:'principal@alnoor.edu.pk',password:'Principal@1', role:'principal', initials:'SI'},
        {name:'Mr. Bilal Hussain',email:'teacher@alnoor.edu.pk',  password:'Teacher@1',   role:'teacher',   initials:'BH'},
        {name:'Ms. Rabia Naz',    email:'accounts@alnoor.edu.pk', password:'Accounts@1',  role:'accounts',  initials:'RN'},
      ];
      const user = users.find(u=>u.email===email&&u.password===password);
      if(user){
        const session={name:user.name,role:user.role,initials:user.initials,email:user.email,loginAt:Date.now()};
        (remember?localStorage:sessionStorage).setItem('an_session',JSON.stringify(session));
        window.location.href='pages/dashboard.html';
      } else {
        errorBox.innerHTML='❌ Invalid email or password. Please check your credentials.';
        errorBox.style.display='flex'; btn.disabled=false; btn.textContent='Sign In →';
      }
    },600);
  });
}
(function(){ const s=localStorage.getItem('an_session')||sessionStorage.getItem('an_session'); if(s) window.location.href='pages/dashboard.html'; })();
