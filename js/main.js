// Smooth mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));
}

// Smooth scroll for internal links (native CSS smooth behavior used, but ensure focus management)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (id && id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // optional focus for accessibility
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
  });
});

// Scroll reveal animations
const revealEls = document.querySelectorAll('.reveal-up');
const io = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      io.unobserve(entry.target);
    }
  }
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Minimal particle background for hero
(function particles() {
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let dpr = window.devicePixelRatio || 1;
  let width, height, particles;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    init();
  }

  function init() {
    const count = Math.floor((width * height) / 11000);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: 1 + Math.random() * 1.6,
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(0, 191, 255, 0.6)';
    ctx.strokeStyle = 'rgba(0, 123, 255, 0.28)';

    // draw lines between close particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < i + 12 && j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y, dist2 = dx * dx + dy * dy;
        if (dist2 < 120 * 120) {
          ctx.globalAlpha = Math.max(0.05, 1 - dist2 / (120 * 120));
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
    requestAnimationFrame(step);
  }

  window.addEventListener('resize', resize);
  resize();
  step();
})();

// Certificate Modal functionality
function openCertificateModal(imageSrc, title) {
  const modal = document.getElementById('certificateModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  
  if (modal && modalImage && modalTitle) {
    modalImage.src = imageSrc;
    modalImage.alt = title;
    modalTitle.textContent = title;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }
}

function closeCertificateModal() {
  const modal = document.getElementById('certificateModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
  }
}

// Info Modal functionality (generic text content)
function openInfoModal(title, htmlContent) {
  const modal = document.getElementById('infoModal');
  const titleEl = document.getElementById('infoModalTitle');
  const contentEl = document.getElementById('infoModalContent');
  if (modal && titleEl && contentEl) {
    titleEl.textContent = title;
    contentEl.innerHTML = htmlContent;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeInfoModal() {
  const modal = document.getElementById('infoModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Close modal when clicking outside the content
document.addEventListener('click', (e) => {
  const certModal = document.getElementById('certificateModal');
  const infoModal = document.getElementById('infoModal');
  if (e.target === certModal) {
    closeCertificateModal();
  }
  if (e.target === infoModal) {
    closeInfoModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCertificateModal();
    closeInfoModal();
  }
});

// Contact form handling with web3forms integration
const form = document.querySelector('.contact-form');
if (form) {
  const note = form.querySelector('.form-note');
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    // Basic validation
    if (!name || !email || !message) {
      note.textContent = 'Please complete all fields.';
      note.style.color = '#ff4444';
      return;
    }

    // Show loading state
    note.textContent = 'Sending...';
    note.style.color = '#00bfff';
    
    // Submit to web3forms
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        note.textContent = '✓ Message sent successfully! I will get back to you soon.';
        note.style.color = '#00ff88';
        form.reset();
      } else {
        note.textContent = '⚠ Something went wrong. Please try again or email directly.';
        note.style.color = '#ffaa00';
      }
    } catch (error) {
      note.textContent = '⚠ Network error. Please check your connection and try again.';
      note.style.color = '#ff4444';
    }
  });
}
