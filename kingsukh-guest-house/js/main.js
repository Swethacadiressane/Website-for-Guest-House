
// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll & active link highlight
const links = document.querySelectorAll('.navbar a.nav-link, .navbar .btn');
links.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if(href && href.startsWith('#')){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
      const nav = document.getElementById('navmenu');
      if(nav && nav.classList.contains('show')){
        new bootstrap.Collapse(nav).hide();
      }
    }
  });
});

const sections = document.querySelectorAll('section, header.hero');
const navLinks = document.querySelectorAll('.navbar .nav-link');
window.addEventListener('scroll', () => {
  let fromTop = window.scrollY + 90;
  sections.forEach(sec => {
    if(sec.offsetTop <= fromTop && sec.offsetTop + sec.offsetHeight > fromTop){
      navLinks.forEach(l => l.classList.remove('active'));
      const id = sec.getAttribute('id');
      const active = document.querySelector(`.navbar a[href="#${id}"]`);
      if(active) active.classList.add('active');
    }
  });
});

// Scroll to top button
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  toTop.style.display = window.scrollY > 400 ? 'inline-flex' : 'none';
});
toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// Placeholder booking form: store locally and show status
(function(){
  const form = document.getElementById('booking-form');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    if(!form.checkValidity()){
      e.stopPropagation();
      form.classList.add('was-validated');
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    const list = JSON.parse(localStorage.getItem('ksgh_bookings') || '[]');
    list.push({...data, ts: new Date().toISOString()});
    localStorage.setItem('ksgh_bookings', JSON.stringify(list));
    const status = document.getElementById('form-status');
    status.classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
  });
})();
