/* jshint esversion: 8 */
/**
 * KAIVA STUDIO - Premium Interactions & Animations
 * Handcrafted Textured Wall Art
 */

document.addEventListener('DOMContentLoaded', () => {
  initSplitText();
  initLoader();
  initCustomCursor();
  initMagneticButtons();
  initMobileMenu();
  initHeaderShrink();
  initScrollReveals();
  initParallax();
  initStatsCounter();
  initInspirationSlider();
  initTimelineProgress();
  initAccordion();
  initContactForm();
});

/* ----------------------------------------------------
   1. Split Text Utility (Awwwards Header Reveal)
------------------------------------------------------- */
function initSplitText() {
  const splitElements = document.querySelectorAll('.hero-headline, .section-title, .about-title');
  splitElements.forEach(el => {
    // Avoid double splitting
    if (el.classList.contains('text-split-done')) return;
    
    const text = el.textContent.trim();
    el.innerHTML = '';
    
    const words = text.split(/\s+/);
    words.forEach((word, idx) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'word-wrap';
      
      const innerSpan = document.createElement('span');
      innerSpan.className = 'word-inner';
      innerSpan.textContent = word;
      innerSpan.style.setProperty('--word-index', idx);
      
      wordSpan.appendChild(innerSpan);
      el.appendChild(wordSpan);
      
      // Add non-breaking space after each word except last
      if (idx < words.length - 1) {
        el.appendChild(document.createTextNode(' '));
      }
    });
    
    el.classList.add('text-split-done');
  });
}

/* ----------------------------------------------------
   2. Page Loader Animation
------------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById('loader');
  const loaderBar = loader.querySelector('.loader-bar');
  const loaderPercentage = loader.querySelector('.loader-percentage');
  
  if (!loader) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 12) + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      
      setTimeout(() => {
        loader.classList.add('fade-out');
        document.body.classList.remove('loading');
        // Trigger initial reveals
        triggerHeroReveals();
      }, 500);
    }
    
    loaderBar.style.width = `${progress}%`;
    loaderPercentage.textContent = `${progress}%`;
  }, 60);
}

function triggerHeroReveals() {
  const heroElements = document.querySelectorAll('#hero .reveal-element');
  heroElements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add('is-visible');
    }, index * 150);
  });
}

/* ----------------------------------------------------
   3. Desktop Custom Cursor & Glow
------------------------------------------------------- */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const glow = document.getElementById('cursor-glow');
  
  if (!cursor || !glow) return;

  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cursor.style.display = 'none';
    glow.style.display = 'none';
    return;
  }

  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
  });

  function animate() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    
    glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
    
    requestAnimationFrame(animate);
  }
  animate();

  const interactiveSelector = 'a, button, input, textarea, .faq-trigger, .card-image-wrap, .mobile-menu-close';
  document.querySelectorAll(interactiveSelector).forEach(item => {
    item.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hovering');
    });
    item.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hovering');
    });
  });
}

/* ----------------------------------------------------
   4. True Magnetic Pull Buttons
------------------------------------------------------- */
function initMagneticButtons() {
  // Only apply on hoverable desktop screens
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const targets = document.querySelectorAll('.magnetic-target');
  
  targets.forEach(target => {
    target.addEventListener('mousemove', (e) => {
      const rect = target.getBoundingClientRect();
      const targetX = rect.left + rect.width / 2;
      const targetY = rect.top + rect.height / 2;
      
      // Distance from mouse to center of button
      const pullX = (e.clientX - targetX) * 0.35;
      const pullY = (e.clientY - targetY) * 0.35;
      
      target.style.transform = `translate3d(${pullX}px, ${pullY}px, 0)`;
      target.style.transition = 'transform 0.1s cubic-bezier(0.16, 1, 0.3, 1)';
    });
    
    target.addEventListener('mouseleave', () => {
      target.style.transform = 'translate3d(0, 0, 0)';
      target.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    });
  });
}

/* ----------------------------------------------------
   5. Mobile Navigation Drawer
------------------------------------------------------- */
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (!menuToggle || !mobileMenu) return;

  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.classList.remove('active');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    menuToggle.classList.toggle('active');
    
    mobileMenu.setAttribute('aria-hidden', isExpanded);
    mobileMenu.classList.toggle('is-open');
    
    if (!isExpanded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  const menuClose = document.getElementById('menu-close');
  if (menuClose) {
    menuClose.addEventListener('click', closeMenu);
  }

  mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* ----------------------------------------------------
   6. Header Shrink on Scroll (Fallback)
------------------------------------------------------- */
function initHeaderShrink() {
  const header = document.getElementById('main-header');
  if (!header) return;

  if (!CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
}

/* ----------------------------------------------------
   7. Scroll Entrance Reveals (Fallback)
------------------------------------------------------- */
function initScrollReveals() {
  if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
    const elements = document.querySelectorAll('.reveal-element');
    if (elements.length === 0) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.closest('#hero')) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    elements.forEach(el => {
      observer.observe(el);
    });
  }
}

/* ----------------------------------------------------
   8. Smooth Scroll Parallax on Images
------------------------------------------------------- */
function initParallax() {
  const parallaxImages = document.querySelectorAll('.card-image, .craft-image');
  if (parallaxImages.length === 0) return;

  const updateParallax = () => {
    const pageY = window.scrollY;
    const viewportHeight = window.innerHeight;
    
    parallaxImages.forEach(img => {
      const rect = img.getBoundingClientRect();
      const elementTop = rect.top + pageY;
      const elementHeight = rect.height;
      
      // Check if image is in view
      if (rect.top < viewportHeight && rect.bottom > 0) {
        const scrollPercent = (pageY + viewportHeight - elementTop) / (viewportHeight + elementHeight);
        // Translate smoothly between -30px and 30px
        const translateVal = (scrollPercent - 0.5) * -60;
        
        // Combine scale and translate
        img.style.transform = `scale(1.1) translateY(${translateVal}px)`;
        img.style.transition = 'transform 0.1s ease-out';
      }
    });
  };

  window.addEventListener('scroll', () => {
    requestAnimationFrame(updateParallax);
  });
  
  // Initialize once
  updateParallax();
}

/* ----------------------------------------------------
   9. Statistics Counter Animation
------------------------------------------------------- */
function initStatsCounter() {
  const statsSection = document.querySelector('.craftsmanship-section');
  const counters = document.querySelectorAll('.stat-number');
  
  if (counters.length === 0 || !statsSection) return;

  let animated = false;

  const countUp = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      let count = 0;
      const speed = 2000 / target;
      
      const updateCount = () => {
        if (count < target) {
          count++;
          counter.textContent = count;
          setTimeout(updateCount, speed);
        } else {
          counter.textContent = target;
        }
      };
      
      updateCount();
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        countUp();
        animated = true;
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}

/* ----------------------------------------------------
   10. Interior Inspiration Slider
------------------------------------------------------- */
function initInspirationSlider() {
  const slider = document.getElementById('inspiration-slider');
  const slides = document.querySelectorAll('.inspiration-slide');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  const dotsContainer = document.getElementById('slide-dots');
  
  if (!slider || slides.length === 0) return;

  let currentSlide = 0;
  const slideCount = slides.length;
  
  const dots = dotsContainer.querySelectorAll('.slide-dot');

  const goToSlide = (index) => {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = (index + slideCount) % slideCount;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  };

  prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => goToSlide(idx));
  });

  let slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);

  slider.addEventListener('mouseenter', () => clearInterval(slideTimer));
  slider.addEventListener('mouseleave', () => {
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  });
}

/* ----------------------------------------------------
   11. Process Timeline Progress on Scroll
------------------------------------------------------- */
function initTimelineProgress() {
  const section = document.querySelector('.process-section');
  const progressLine = document.getElementById('timeline-progress');
  const container = document.querySelector('.timeline-container');
  
  if (!section || !progressLine || !container) return;

  const updateTimeline = () => {
    const rect = container.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    
    if (rect.top < viewportHeight && rect.bottom > 0) {
      const start = viewportHeight * 0.8;
      const distance = viewportHeight * 0.6 + rect.height;
      const scrolled = start - rect.top;
      let percent = Math.min(1, Math.max(0, scrolled / distance));
      
      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        progressLine.style.height = `${percent * 90}%`;
        progressLine.style.width = '100%';
      } else {
        progressLine.style.width = `${percent * 100}%`;
        progressLine.style.height = '100%';
      }
    }
  };

  window.addEventListener('scroll', () => {
    requestAnimationFrame(updateTimeline);
  });
  
  updateTimeline();
}

/* ----------------------------------------------------
   12. Accessible Accordion FAQs
------------------------------------------------------- */
function initAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (items.length === 0) return;

  items.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      
      items.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          otherItem.querySelector('.faq-content').setAttribute('aria-hidden', 'true');
          otherItem.querySelector('.faq-content').style.maxHeight = '0';
        }
      });

      if (!isOpen) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
        content.setAttribute('aria-hidden', 'false');
        content.style.maxHeight = `${content.scrollHeight}px`;
      } else {
        item.classList.remove('active');
        trigger.setAttribute('aria-expanded', 'false');
        content.setAttribute('aria-hidden', 'true');
        content.style.maxHeight = '0';
      }
    });
  });
}

/* ----------------------------------------------------
   13. Inquiry Form Validation & Submission
------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusMsg = document.getElementById('form-status-msg');
  
  if (!form) return;

  const validateField = (field, errorId) => {
    const parent = field.closest('.form-group');
    let isValid = true;

    if (field.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(field.value.trim());
    } else {
      isValid = field.value.trim().length > 0;
    }

    if (!isValid) {
      parent.classList.add('has-error');
    } else {
      parent.classList.remove('has-error');
    }

    return isValid;
  };

  const fields = form.querySelectorAll('input[required], textarea[required]');
  fields.forEach(field => {
    const errorId = `${field.name}-error`;
    field.addEventListener('blur', () => validateField(field, errorId));
    field.addEventListener('input', () => {
      const parent = field.closest('.form-group');
      if (parent.classList.contains('has-error')) {
        validateField(field, errorId);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isFormValid = true;
    
    fields.forEach(field => {
      const errorId = `${field.name}-error`;
      const isValid = validateField(field, errorId);
      if (!isValid) isFormValid = false;
    });

    if (isFormValid) {
      const submitBtn = form.querySelector('.btn-submit');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Submitting Inquiries...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        statusMsg.className = 'form-status-msg success';
        statusMsg.textContent = 'Thank you. Your custom artwork request has been sent to our lead artist. We will reach out within 24 hours.';
        form.reset();
        
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        setTimeout(() => {
          statusMsg.style.display = 'none';
        }, 8000);
      }, 1500);
    } else {
      statusMsg.className = 'form-status-msg error';
      statusMsg.textContent = 'Please correct the highlighted fields before submitting.';
    }
  });
}
