/* ==========================================================================
   Zablon Obel — Portfolio Interactivity (Vanilla JS)
   ========================================================================== */

(function () {
  'use strict';

  const PROJECTS_DATA = {
    'mkulima-connect': {
      category: 'Web · Agricultural E-Commerce',
      title: 'Mkulima Connect',
      subtitle: 'Multi-Vendor Agricultural Marketplace',
      description:
        'A multi-vendor e-commerce platform developed with Laravel and PHP to connect agricultural producers directly with buyers in an organized online marketplace.',
      highlights: [
        'Multi-vendor architecture supporting separate seller storefronts and product catalogs.',
        'Server-side MVC routing, authentication, and relational database modeling built in Laravel & PHP.',
        'Designed for intuitive browsing, vendor listing workflows, and scalable order management.'
      ],
      stack: ['Laravel', 'PHP', 'MySQL', 'HTML5', 'CSS3']
    },
    'zabu-computers': {
      category: 'Mobile · E-Commerce',
      title: 'Zabu Computers',
      subtitle: 'Cross-Platform E-Commerce Application',
      description:
        'A Flutter-powered mobile e-commerce application created for online computer product listing, catalog exploration, and customer management.',
      highlights: [
        'Built with Flutter for consistent cross-platform UI performance across mobile screen sizes.',
        'Structured product catalog screens for listing computer hardware and accessories.',
        'Customer management workflows tailored for retail operations and order tracking.'
      ],
      stack: ['Flutter', 'Dart', 'Mobile UI', 'E-Commerce']
    },
    nexovofit: {
      category: 'Web · Health & Fitness',
      title: 'NexovoFit',
      subtitle: 'Fitness Tracking System',
      description:
        'A responsive fitness tracking web application pairing a modern Tailwind CSS user interface with PHP (XAMPP) backend operations.',
      highlights: [
        'Responsive frontend crafted with Tailwind CSS for clean usability on mobile and desktop.',
        'PHP backend running on XAMPP handling user activity records and data persistence.',
        'Structured interface focused on clear workout logging and progress visibility.'
      ],
      stack: ['Tailwind CSS', 'PHP (XAMPP)', 'MySQL', 'HTML5', 'JavaScript']
    },
    'lua-2d-game': {
      category: 'Game Development · 2D',
      title: '2D Arcade Game',
      subtitle: 'Core 2D Gameplay Mechanics',
      description:
        'A 2D game built using Lua with a strong focus on responsive player controls, real-time rendering loops, and core gameplay mechanics.',
      highlights: [
        'Implemented real-time update and draw loops for smooth 2D movement and input handling.',
        'Designed collision checks, state transitions, and core challenge mechanics from scratch.',
        'Lightweight, modular Lua scripts separating entities, game state, and level rules.'
      ],
      stack: ['Lua', '2D Game Architecture', 'Collision Logic']
    },
    'java-game': {
      category: 'Game Development · OOP',
      title: 'Java-based Game',
      subtitle: 'Object-Oriented Game Logic',
      description:
        'A game developed in Java applying object-oriented programming principles, encapsulated game entities, and structured logic.',
      highlights: [
        'Engineered using clean OOP principles — inheritance, polymorphism, and encapsulation.',
        'Deterministic game state management and modular class design for maintainability.',
        'Built to strengthen algorithmic problem-solving and event-driven programming skills.'
      ],
      stack: ['Java', 'Object-Oriented Programming', 'Game Logic']
    }
  };

  /* ------------------------------------------------------------------------
     1. Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     2. Theme Toggle (Light / Dark)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  function setTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    localStorage.setItem('zo-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  if (themeToggle) {
    const initialTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    themeToggle.setAttribute(
      'aria-label',
      initialTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );

    themeToggle.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileNavLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Progress Bar & Scroll-Spy Active Navigation
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('main section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      scrollProgress.style.width = pct + '%';
    }

    let currentId = '';
    const offset = 130;
    sections.forEach(function (section) {
      const top = section.offsetTop - offset;
      if (scrollTop >= top) {
        currentId = section.id;
      }
    });

    allNavLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      link.classList.toggle('is-active', href === '#' + currentId);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     6. Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      projectCards.forEach(function (card) {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Project Detail Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('projectModal');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalStack = document.getElementById('modalStack');
  const modalClose = document.getElementById('modalClose');
  const modalDismissBtn = document.getElementById('modalDismissBtn');
  const modalInquireBtn = document.getElementById('modalInquireBtn');
  const subjectInput = document.getElementById('messageSubject');

  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS_DATA[projectId];
    if (!project || !modal) return;

    lastFocusedTrigger = triggerEl || null;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalSubtitle.textContent = project.subtitle;
    modalDescription.textContent = project.description;

    modalHighlights.innerHTML = '';
    project.highlights.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalStack.innerHTML = '';
    project.stack.forEach(function (tech) {
      const span = document.createElement('span');
      span.className = 'chip';
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    if (modalInquireBtn) {
      modalInquireBtn.setAttribute('data-inquire-title', project.title);
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('.project-detail-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openProjectModal(trigger.getAttribute('data-project-id'), trigger);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeProjectModal);

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener('click', function () {
      const projectTitle = modalInquireBtn.getAttribute('data-inquire-title');
      closeProjectModal();
      if (subjectInput && projectTitle) {
        subjectInput.value = 'Inquiry about ' + projectTitle;
      }
    });
  }

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeProjectModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.hidden) {
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Education Coursework Accordion
     ------------------------------------------------------------------------ */
  const courseworkToggle = document.getElementById('courseworkToggle');
  const courseworkPanel = document.getElementById('courseworkPanel');

  if (courseworkToggle && courseworkPanel) {
    courseworkToggle.addEventListener('click', function () {
      const expanded = courseworkToggle.getAttribute('aria-expanded') === 'true';
      courseworkToggle.setAttribute('aria-expanded', String(!expanded));
      courseworkPanel.hidden = expanded;
    });
  }

  /* ------------------------------------------------------------------------
     9. Toast Notification & Copy Email
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 3000);
  }

  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const email = btn.getAttribute('data-copy-email');
      if (!email) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            showToast('Email copied: ' + email);
          })
          .catch(function () {
            showToast('Email: ' + email);
          });
      } else {
        const temp = document.createElement('input');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand('copy');
          showToast('Email copied: ' + email);
        } catch (err) {
          showToast('Email: ' + email);
        }
        document.body.removeChild(temp);
      }
    });
  });

  /* ------------------------------------------------------------------------
     10. Contact Form Validation & mailto: Composer
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');

  function setFieldError(input, message) {
    const field = input.closest('.form-field');
    const errorEl = field ? field.querySelector('.field-error') : null;
    input.classList.toggle('is-invalid', Boolean(message));
    if (errorEl) {
      errorEl.textContent = message || '';
    }
  }

  if (contactForm) {
    const nameInput = document.getElementById('senderName');
    const emailInput = document.getElementById('senderEmail');
    const subjInput = document.getElementById('messageSubject');
    const bodyInput = document.getElementById('messageBody');

    [nameInput, emailInput, subjInput, bodyInput].forEach(function (input) {
      if (!input) return;
      input.addEventListener('input', function () {
        if (input.classList.contains('is-invalid')) {
          setFieldError(input, '');
        }
      });
    });

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      let valid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjVal = subjInput.value.trim();
      const bodyVal = bodyInput.value.trim();

      if (nameVal.length < 2) {
        setFieldError(nameInput, 'Please enter your name.');
        valid = false;
      } else {
        setFieldError(nameInput, '');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        setFieldError(emailInput, 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailInput, '');
      }

      if (subjVal.length < 3) {
        setFieldError(subjInput, 'Please enter a short subject.');
        valid = false;
      } else {
        setFieldError(subjInput, '');
      }

      if (bodyVal.length < 10) {
        setFieldError(bodyInput, 'Please write a brief message (at least 10 characters).');
        valid = false;
      } else {
        setFieldError(bodyInput, '');
      }

      if (!valid) {
        showToast('Please check the highlighted form fields.');
        return;
      }

      const recipient = 'zablonobel08@gmail.com';
      const formattedBody =
        'Hi Zablon,\n\n' +
        bodyVal +
        '\n\n---\nFrom: ' +
        nameVal +
        ' (' +
        emailVal +
        ')';

      const mailtoUrl =
        'mailto:' +
        recipient +
        '?subject=' +
        encodeURIComponent(subjVal) +
        '&body=' +
        encodeURIComponent(formattedBody);

      showToast('Opening your email app...');
      window.location.href = mailtoUrl;
    });
  }
})();
