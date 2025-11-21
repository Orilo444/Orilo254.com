// Small utilities: mobile nav, form validation, and year
(function(){
// set year
document.getElementById('year')?.textContent = new Date().getFullYear();


// nav toggles (multiple pages have different toggle IDs)
function setupToggle(idToggle, idNav){
const btn = document.getElementById(idToggle);
const nav = document.getElementById(idNav);
if(!btn || !nav) return;
btn.addEventListener('click', ()=>{
const expanded = btn.getAttribute('aria-expanded') === 'true';
btn.setAttribute('aria-expanded', String(!expanded));
const hidden = nav.getAttribute('aria-hidden') === 'false';
nav.style.display = hidden ? 'none' : 'block';
nav.setAttribute('aria-hidden', String(!hidden));
});
}
setupToggle('nav-toggle','main-nav');
setupToggle('nav-toggle-c','main-nav-c');
setupToggle('nav-toggle-e','main-nav-e');
setupToggle('nav-toggle-s','main-nav-s');
setupToggle('nav-toggle-a','main-nav-a');
setupToggle('nav-toggle-contact','main-nav-contact');


// simple contact form validation (client-side only)
const form = document.getElementById('contact-form');
if(form){
form.addEventListener('submit', function(e){
e.preventDefault();
const name = form.querySelector('#name');
const email = form.querySelector('#email');
const message = form.querySelector('#message');
const status = document.getElementById('form-status');


// basic checks
if(!name.value || name.value.trim().length < 2){ status.textContent = 'Please enter your name (min 2 characters).'; name.focus(); return; }
if(!email.value || !/^\S+@\S+\.\S+$/.test(email.value)){ status.textContent = 'Please enter a valid email address.'; email.focus(); return; }
if(!message.value || message.value.trim().length < 10){ status.textContent = 'Message is too short (min 10 characters).'; message.focus(); return; }


// simulation only — do not send messages from client-side
status.textContent = 'Thanks! Your message has been noted (simulation).';
form.reset();
});
}
})();