// Active section highlight on scroll
const navLinks = [...document.querySelectorAll('nav a')];
const sections = [...document.querySelectorAll('main section[id]')];

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => (link.style.color = ''));
        const active = navLinks.find(
          (link) => link.getAttribute('href') === `#${entry.target.id}`
        );
        if (active) active.style.color = 'var(--accent)';
      }
    });
  },
  { rootMargin: '-35% 0px -55% 0px' }
);

sections.forEach((section) => observer.observe(section));

// Role typewriter animation starting with "Data Analyst"
const roleEl = document.getElementById('roleTypewriter');
if (roleEl) {
  const roles = [
    'Data Analyst',
    'MIS Executive',
    'Data & Reporting Analyst'
  ];
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = false;

  const typeLoop = () => {
    const current = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
      roleEl.textContent = current.slice(0, charIndex);
    } else {
      charIndex++;
      roleEl.textContent = current.slice(0, charIndex);
    }

    let delay = isDeleting ? 45 : 85;
    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      delay = 1800;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }
    setTimeout(typeLoop, delay);
  };

  setTimeout(typeLoop, 1800);
}
