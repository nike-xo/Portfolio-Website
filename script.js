// Smooth scroll to About Me
function scrollToAbout() {
  const aboutSection = document.querySelector('.about');
  aboutSection.scrollIntoView({ behavior: 'smooth' });
}

// Contact form submission
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  document.getElementById("response").innerText = "Message sent successfully!";
  this.reset();
});

// Animate skills and fade-in sections on scroll
const skills = document.querySelectorAll('.skill__bar');
const sections = document.querySelectorAll('.about, .skills, .contact');

function animateOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  // Skills animation
  skills.forEach(skill => {
    const skillTop = skill.getBoundingClientRect().top;
    if(skillTop < triggerBottom) {
      skill.classList.add('fill');
    }
  });

  // Fade-in sections
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if(sectionTop < triggerBottom) {
      section.classList.add('show');
    }
  });
}

// Listen to scroll
window.addEventListener('scroll', animateOnScroll);

// Trigger animation if already in view
animateOnScroll();