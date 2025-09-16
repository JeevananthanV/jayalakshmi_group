
(function(){
  // Simple front-end behaviours (no backend). Replace with your API calls when ready.

  // handle contact form submit
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', e=>{
      e.preventDefault();
      const payload = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone') ? document.getElementById('phone').value : '',
        service: document.getElementById('serviceSelect') ? document.getElementById('serviceSelect').value : '',
        message: document.getElementById('message').value
      };
      console.log('Contact payload', payload);
      alert('Thanks! Your message was sent.');
      contactForm.reset();
    });
  }

  // simple active nav highlight
  const links = document.querySelectorAll('header nav a');
  links.forEach(a=>{
    try{
      if(a.href === window.location.href || a.getAttribute('href') === window.location.pathname) a.classList.add('active');
    }catch(e){}
  });
})();
