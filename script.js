// Simple interactions: highlight active nav, smooth scroll, contact form local validation and save to localStorage
document.addEventListener('DOMContentLoaded', ()=>{
  // Active nav link based on filename
  const navLinks = document.querySelectorAll('.nav-links a');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a => {
    if(a.getAttribute('href') === path) a.classList.add('active');
  });

  // Smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // Contact form handling
  const form = document.querySelector('#contact-form');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = form.querySelector('[name=name]').value.trim();
      const email = form.querySelector('[name=email]').value.trim();
      const message = form.querySelector('[name=message]').value.trim();
      if(!name || !email || !message){ alert('Please fill all fields.'); return; }
      // store to localStorage (demo)
      const messages = JSON.parse(localStorage.getItem('messages') || '[]');
      messages.push({name,email,message,time:new Date().toISOString()});
      localStorage.setItem('messages', JSON.stringify(messages));
      alert('Message saved locally (demo). Thank you!');
      form.reset();
    });
  }
});