// Back to Top Button
const backToTop = document.getElementById('backToTop');

window.onscroll = function() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
};

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Fade-in sections on scroll
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

sections.forEach(section => {
  observer.observe(section);
});
// Typewriter effect for name
const name = "Ilha Sanoon";
const typedName = document.getElementById('typed-name');
let index = 0;

function typeName() {
  if (index < name.length) {
    typedName.textContent += name[index];
    index++;
    setTimeout(typeName, 150); // typing speed in ms
  }
}

// Start typing when page loads
window.addEventListener('DOMContentLoaded', typeName);
// Flash effect when clicking nav links
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    // Add a temporary flash effect
    targetSection.classList.add('flash');
    setTimeout(() => targetSection.classList.remove('flash'), 500); // flash duration
  });
});
