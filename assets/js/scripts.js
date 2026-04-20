/**
 * ProTrain Institute - Premium Business Website Scripts
 * Handles scroll animations, navbar effects, course modal, and form interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // ====== Navbar Scroll Effect ======
  const header = document.querySelector('.site-header');
  
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check
  
  // ====== Scroll Reveal Animation ======
  const revealElements = document.querySelectorAll('.reveal, .feature-card, .course-card, .testimonial-card, .leader-card');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optional: stop observing once revealed
        // revealObserver.unobserve(entry.target);
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));
  
  // ====== Smooth Scroll for Anchor Links ======
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  
  // ====== Course Card Modal ======
  const modal = document.getElementById('course-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalDuration = document.getElementById('modal-duration');
  const closeButtons = document.querySelectorAll('[data-close]');
  const learnMoreButtons = document.querySelectorAll('.learn-more');
  const enrollButtons = document.querySelectorAll('.enroll-btn');
  
  function openModal(title, desc, duration) {
    if (!modal) return;
    
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalDuration.textContent = 'Duration: ' + duration;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Focus trap
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }
  
  function closeModal() {
    if (!modal) return;
    
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  
  // Learn More button click handler
  learnMoreButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const title = e.currentTarget.dataset.title;
      const desc = e.currentTarget.dataset.desc;
      const duration = e.currentTarget.dataset.duration;
      openModal(title, desc, duration);
    });
  });
  
  // Enroll Now button - redirects to contact
  enrollButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.href = 'contact.html';
    });
  });
  
  // Close modal handlers
  closeButtons.forEach(btn => {
    btn.addEventListener('click', closeModal);
  });
  
  // Close on overlay click
  if (modal) {
    const overlay = modal.querySelector('.modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', closeModal);
    }
  }
  
  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });
  
  // ====== Contact Form Handling ======
  const contactForms = [
    document.getElementById('contact-form'),
    document.getElementById('home-contact-form')
  ];
  
  contactForms.forEach(form => {
    if (!form) return;
    
    const statusEl = form.querySelector('.form-status');
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(form);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');
      
      // Basic validation
      if (!name || !email || !message) {
        if (statusEl) {
          statusEl.textContent = 'Please fill in all required fields.';
          statusEl.className = 'form-status error';
        }
        return;
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        if (statusEl) {
          statusEl.textContent = 'Please enter a valid email address.';
          statusEl.className = 'form-status error';
        }
        return;
      }
      
      // Success simulation
      if (statusEl) {
        statusEl.textContent = 'Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.';
        statusEl.className = 'form-status success';
      }
      
      // Reset form
      form.reset();
      
      // Clear status after 5 seconds
      setTimeout(() => {
        if (statusEl) {
          statusEl.textContent = '';
          statusEl.className = 'form-status';
        }
      }, 5000);
    });
  });
  
  // ====== Button Hover Effects ======
  const buttons = document.querySelectorAll('.btn');
  
  buttons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-3px)';
    });
    
    btn.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
  
  // ====== Stats Counter Animation (if exists) ======
  const statNumbers = document.querySelectorAll('.stat-number');
  
  if (statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const stat = entry.target;
          const target = stat.textContent;
          const isNumber = /^\d+/.test(target);
          
          if (isNumber) {
            const num = parseInt(target.replace(/,/g, ''));
            animateCounter(stat, 0, num, 2000);
          }
          
          statsObserver.unobserve(stat);
        }
      });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => statsObserver.observe(stat));
  }
  
  // Counter animation function
  function animateCounter(element, start, end, duration) {
    const startTime = performance.now();
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (end - start) * easeOut);
      
      element.textContent = current.toLocaleString() + '+';
      
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    
    requestAnimationFrame(update);
  }
  
  // ====== Mobile Navigation Toggle ======
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  const navOverlay = document.getElementById('nav-overlay');

  function openNav() {
    mainNav.classList.add('active');
    navToggle.classList.add('active');
    navOverlay.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    mainNav.classList.remove('active');
    navToggle.classList.remove('active');
    navOverlay.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle && mainNav) {
    // Toggle on hamburger click
    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mainNav.classList.contains('active')) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close on overlay click
    if (navOverlay) {
      navOverlay.addEventListener('click', closeNav);
    }

    // Close when a nav link is clicked (navigate to page)
    mainNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        closeNav();
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('active')) {
        closeNav();
      }
    });
  }
  
  // ====== Lazy Load Images (placeholder for future use) ======
  const lazyImages = document.querySelectorAll('img[data-src]');
  
  if (lazyImages.length > 0) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
  }
  
  console.log('ProTrain Institute - Website initialized successfully');
});