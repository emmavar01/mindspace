const bars = document.getElementById('bars');
const navLinks = document.querySelector('.nav-links');

bars.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});