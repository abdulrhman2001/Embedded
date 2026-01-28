  // Navbar Scroll Effect
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navId');
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Page Loader
  const pageLoader = document.getElementById('pageLoader');
  window.addEventListener('load', () => {
    if (pageLoader) {
      pageLoader.classList.add('hidden');
    }
  });

  // Theme Toggle
  const themeToggle = document.getElementById('themeToggle');
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (themeToggle) {
      themeToggle.innerHTML = theme === 'light'
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
    }
  };

  const storedTheme = localStorage.getItem('theme');
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(storedTheme || (prefersLight ? 'light' : 'dark'));

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      applyTheme(currentTheme === 'light' ? 'dark' : 'light');
    });
  }

  // Language Toggle (EN/AR)
  const langToggle = document.getElementById('langToggle');
  const translatableNodes = document.querySelectorAll('[data-en]');
  let startTyping = () => {};

  const applyLanguage = (lang) => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('lang', lang);

    translatableNodes.forEach((node) => {
      const value = node.getAttribute(`data-${lang}`);
      if (value) {
        node.textContent = value;
      }
    });

    if (langToggle) {
      const label = langToggle.querySelector('.lang-label');
      if (label) {
        label.textContent = lang === 'ar' ? 'EN' : 'AR';
      }
    }
    startTyping();
  };

  const storedLang = localStorage.getItem('lang');
  const browserLang = navigator.language && navigator.language.startsWith('ar') ? 'ar' : 'en';
  applyLanguage(storedLang || browserLang);

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const currentLang = document.documentElement.lang || 'en';
      applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });
  }

  // Hero Typing Effect
  const typingTarget = document.querySelector('.hero-typing');
  const typingRoles = {
    en: [
      'Software Engineer',
      'Web Developer',
      'Problem Solver',
      'Clean Code Advocate'
    ],
    ar: [
      'مهندس برمجيات',
      'مطور ويب',
      'محلل مشكلات',
      'مطور كود نظيف'
    ]
  };

  let typingTimer;
  startTyping = () => {
    if (!typingTarget) return;
    if (typingTimer) {
      clearTimeout(typingTimer);
    }
    const lang = document.documentElement.lang || 'en';
    const roles = typingRoles[lang];
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const step = () => {
      const current = roles[roleIndex];
      typingTarget.textContent = current.substring(0, charIndex);
      if (!deleting) {
        charIndex += 1;
        if (charIndex > current.length) {
          deleting = true;
          typingTimer = setTimeout(step, 1200);
          return;
        }
      } else {
        charIndex -= 1;
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      typingTimer = setTimeout(step, deleting ? 40 : 70);
    };

    step();
  };

  startTyping();
  window.addEventListener('languagechange', startTyping);

  // Scroll Reveal Animations
  const revealElements = () => {
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const windowHeight = window.innerHeight;
    
    elements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < windowHeight - elementVisible) {
        element.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealElements);
  revealElements();

  // Count-Up Numbers (Stats + Expertise)
  const countUps = document.querySelectorAll('.count-up');
  const animateCountUp = (el) => {
    const target = parseFloat(el.dataset.target || '0');
    const suffix = el.dataset.suffix || '';
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = 1400;
    let startTime = null;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const value = progress * target;
      const formatted = decimals ? value.toFixed(decimals) : Math.floor(value).toString();
      el.textContent = `${formatted}${suffix}`;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  };

  if (countUps.length) {
    const countObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          if (!el.dataset.animated) {
            el.dataset.animated = 'true';
            animateCountUp(el);
          }
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.4 });

    countUps.forEach((el) => countObserver.observe(el));
  }

  // Product Card Flip Animation - Works on both hover and click
  document.querySelectorAll('.card_item').forEach((card) => {
    const cta = card.querySelector('.card-back-cta');
    if (cta) {
      cta.addEventListener('click', (event) => {
        event.stopPropagation();
      });
    }

    // Click to flip
    card.addEventListener('click', function() {
      this.style.transform = '';
      this.classList.toggle('flipped');
    });
    
    // Optional: Add visual hint on hover
    card.addEventListener('mouseenter', function() {
      if (!this.classList.contains('flipped')) {
        this.style.transform = 'rotateY(5deg) scale(1.02)';
      }
    });
    
    card.addEventListener('mouseleave', function() {
      if (!this.classList.contains('flipped')) {
        this.style.transform = 'rotateY(0deg) scale(1)';
      }
    });
  });

  // Contact Form Validation with Floating Labels
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const inputs = contactForm.querySelectorAll('.form-input, .form-textarea, .form-select');
    
    inputs.forEach((input) => {
      input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
      });
      
      input.addEventListener('blur', function() {
        if (!this.value) {
          this.parentElement.classList.remove('focused');
        }
      });
      
      if (input.value) {
        input.parentElement.classList.add('focused');
      }
    });

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      let isValid = true;
      const formData = {};
      
      inputs.forEach((input) => {
        const errorDiv = input.parentElement.querySelector('.form-error');
        
        input.classList.remove('error');
        if (errorDiv) errorDiv.style.display = 'none';
        
        if (input.hasAttribute('required') && !input.value.trim()) {
          isValid = false;
          input.classList.add('error');
          if (errorDiv) {
            errorDiv.style.display = 'block';
            const lang = document.documentElement.lang || 'en';
            const message = errorDiv.getAttribute(`data-${lang}`) || 'This field is required';
            errorDiv.textContent = message;
          }
        }
        
        if (input.type === 'email' && input.value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(input.value)) {
            isValid = false;
            input.classList.add('error');
            if (errorDiv) {
              errorDiv.style.display = 'block';
              const lang = document.documentElement.lang || 'en';
              const message = errorDiv.getAttribute(`data-${lang}`) || 'Please enter a valid email address';
              errorDiv.textContent = message;
            }
          }
        }
        
        if (input.name || input.id) {
          formData[input.name || input.id] = input.value;
        }
      });
      
      if (isValid) {
        const successMsg = document.getElementById('formSuccess');
        if (successMsg) {
          successMsg.style.display = 'block';
          contactForm.reset();
          
          inputs.forEach((input) => {
            input.parentElement.classList.remove('focused');
          });
          
          setTimeout(() => {
            successMsg.style.display = 'none';
          }, 5000);
        }
        
        console.log('Form submitted:', formData);
      }
    });
  }

  // Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Active Navigation Highlight
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = Array.from(navLinks)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const setActiveLink = () => {
    let currentId = '';
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  // Project Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // Particle Animation for Hero
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: rgba(0, 217, 255, 0.6);
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: float ${5 + Math.random() * 10}s linear infinite;
        opacity: ${0.3 + Math.random() * 0.5};
      `;
      particlesContainer.appendChild(particle);
      
      setTimeout(() => particle.remove(), 15000);
    };
    
    // Create initial particles
    for (let i = 0; i < 30; i++) {
      setTimeout(createParticle, i * 200);
    }
    
    // Continue creating particles
    setInterval(createParticle, 500);
    
    // Add floating animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0% { transform: translateY(0) translateX(0); }
        25% { transform: translateY(-20px) translateX(10px); }
        50% { transform: translateY(-40px) translateX(-10px); }
        75% { transform: translateY(-20px) translateX(10px); }
        100% { transform: translateY(0) translateX(0); }
      }
    `;
    document.head.appendChild(style);
  }
