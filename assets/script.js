const menuBtn = document.querySelector('#menuBtn');
const navMenu = document.querySelector('#navMenu');
menuBtn.addEventListener('click', () => navMenu.classList.toggle('open'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('nav a').forEach(a => {
  a.addEventListener('click', () => navMenu.classList.remove('open'));
});
