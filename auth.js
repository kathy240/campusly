// Simple front-end login (demo only: data is stored in this browser, not on a server)
const USERS_KEY='campusly_users', SESSION_KEY='campusly_session';
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const users=()=>{
  const u=read(USERS_KEY,null);
  if(u)return u;
  const seed=[{name:'Jamie Dela Cruz',email:'student@campusly.com',password:'campusly123'}];
  localStorage.setItem(USERS_KEY,JSON.stringify(seed));
  return seed;
};
const session=()=>read(SESSION_KEY,null);
const onLogin=location.pathname.endsWith('login.html');

// Send logged-out visitors to the login page
if(!session()&&!onLogin)location.replace('login.html');

function logIn(email,password){
  const u=users().find(x=>x.email.toLowerCase()===email.trim().toLowerCase()&&x.password===password);
  if(!u)return 'Email or password is incorrect.';
  localStorage.setItem(SESSION_KEY,JSON.stringify({name:u.name,email:u.email}));
  location.replace('index.html');
}
function signUp(name,email,password){
  if(!name.trim()||!email.trim())return 'Please fill in your name and email.';
  if(password.length<6)return 'Password must be at least 6 characters.';
  const list=users();
  if(list.some(x=>x.email.toLowerCase()===email.trim().toLowerCase()))return 'That email already has an account.';
  list.push({name:name.trim(),email:email.trim(),password});
  localStorage.setItem(USERS_KEY,JSON.stringify(list));
  return logIn(email,password);
}
function logOut(){localStorage.removeItem(SESSION_KEY);location.replace('login.html')}

// Show the logged-in name in the sidebar and wire up the Log out button
document.addEventListener('DOMContentLoaded',()=>{
  const s=session(),n=document.getElementById('uname');
  if(s&&n){
    n.textContent=s.name;
    document.getElementById('av').textContent=s.name.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toUpperCase();
  }
  const b=document.getElementById('logout');if(b)b.onclick=logOut;
});