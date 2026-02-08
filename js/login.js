 
const loginTab=document.getElementById('loginTab');
const signupTab=document.getElementById('signupTab');
const loginForm=document.getElementById('loginForm');
const signupForm=document.getElementById('signupForm');
const subtitle=document.getElementById('subtitle');
const switchText=document.getElementById('switchText');

/* SWITCH */
loginTab.onclick=()=>show('login');
signupTab.onclick=()=>show('signup');
switchText.onclick=()=>show(loginForm.classList.contains('active')?'signup':'login');

function show(type){
  loginForm.classList.toggle('active',type==='login');
  signupForm.classList.toggle('active',type==='signup');
  loginTab.classList.toggle('active',type==='login');
  signupTab.classList.toggle('active',type==='signup');
  subtitle.textContent=type==='login'?'Login to continue':'Create your Foodie account';
  switchText.textContent=type==='login'?'Don\'t have an account? Signup':'Already have an account? Login';
}

/* PASSWORD TOGGLE */
document.querySelectorAll('.toggle').forEach(t=>{
  t.onclick=()=>{
    const input=t.previousElementSibling;
    input.type=input.type==='password'?'text':'password';
    t.classList.toggle('fa-eye');
    t.classList.toggle('fa-eye-slash');
  }
});

/* TOAST */
function toast(msg){
  const t=document.createElement('div');
  t.className='toast';
  t.innerText=msg;
  document.body.appendChild(t);
  setTimeout(()=>t.classList.add('show'),100);
  setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),300)},2500);
}

/* SUBMIT */
document.querySelectorAll('form').forEach(f=>{
  f.onsubmit=e=>{
    e.preventDefault();
    const btn=f.querySelector('.submit');
    btn.classList.add('loading');
    btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Please wait';
    setTimeout(()=>{
      toast('Success 🍕');
      btn.classList.remove('loading');
      btn.innerHTML='Done';
    },1500);
  }
});
 