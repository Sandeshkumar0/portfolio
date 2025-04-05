// Typing animation using Typed.js
const typed = new Typed("#typed", {
    strings: [
      "Frontend Developer",
      "Tech Enthusiast",
      "Open Source Contributor",
      "Creative Designer"
    ],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true
  });
  
  // Dark mode toggle
  const themeToggle = document.getElementById('themeToggle');
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
  });
  
  // Project Hover Animation
  const projectLinks = document.querySelectorAll('.project-link');
  projectLinks.forEach(link => {
    link.addEventListener('mouseover', () => link.classList.add('hovered'));
    link.addEventListener('mouseout', () => link.classList.remove('hovered'));
  });
  