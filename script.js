/* ============================================
   ARJUNSIVA SD — Portfolio JavaScript
   ============================================ */

// ── Navbar scroll effect ─────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ── Mobile menu ──────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
});

const closeMenu = () => {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
};

mobileClose.addEventListener('click', closeMenu);
mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

// ── Scroll reveal ────────────────────────────
const revealElements = document.querySelectorAll(
  '.section-label, .section-title, .about-text, .about-cards, ' +
  '.skill-category, .timeline-item, .project-card, .edu-card, ' +
  '.contact-sub, .contact-card, .mini-card, .info-item'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, entry.target.dataset.delay || 0);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

// Staggered delays for grid children
const staggerGroups = [
  '.skills-grid .skill-category',
  '.projects-grid .project-card',
  '.about-cards .mini-card',
  '.contact-grid .contact-card',
  '.edu-grid .edu-card',
  '.about-info-grid .info-item',
];

staggerGroups.forEach(selector => {
  const items = document.querySelectorAll(selector);
  items.forEach((item, i) => {
    item.dataset.delay = i * 80;
  });
});

revealElements.forEach(el => revealObserver.observe(el));

// ── Active nav link highlight ─────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('active-nav', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── Avatar card tilt effect ───────────────────
const avatarCard = document.getElementById('avatar-card');
if (avatarCard) {
  avatarCard.addEventListener('mousemove', (e) => {
    const rect = avatarCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    avatarCard.style.transform = `
      perspective(600px)
      rotateY(${x * 12}deg)
      rotateX(${-y * 12}deg)
      translateY(-8px)
      scale(1.02)
    `;
  });
  avatarCard.addEventListener('mouseleave', () => {
    avatarCard.style.transform = '';
  });
}

// ── Smooth nav anchor scrolling ───────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── Typed role effect ─────────────────────────
const roles = [
  'Technical Support Trainee',
  'Cloud Infrastructure Enthusiast',
  'AWS Services Explorer',
  'Hardware & Network Specialist',
];
const roleEl = document.querySelector('.hero-role');
if (roleEl) {
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let paused = false;

  const typeRole = () => {
    if (paused) return;
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      roleEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeRole, 400);
        return;
      }
      setTimeout(typeRole, 35);
    } else {
      charIdx++;
      roleEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        paused = true;
        setTimeout(() => {
          paused = false;
          deleting = true;
          typeRole();
        }, 2800);
        return;
      }
      setTimeout(typeRole, 65);
    }
  };

  // Start after hero animation delay
  setTimeout(typeRole, 1200);
}

// ── Skill tag hover sparkle ───────────────────
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', function () {
    this.style.boxShadow = '0 0 10px currentColor';
  });
  tag.addEventListener('mouseleave', function () {
    this.style.boxShadow = '';
  });
});

// ── Page load fade in ─────────────────────────
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});
