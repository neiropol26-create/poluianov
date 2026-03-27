/* ═══════════════════════════════════════════════════
   PREMIUM PRESENTATION — SCRIPT
   Animations, scroll effects, interactions
═══════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── Intersection Observer for AOS ─── */
  const AOS_DURATION = 700;
  const AOS_EASING = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)';
  const AOS_OFFSET = 60;

  function initAOS() {
    const elements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.dataset.aosDelay || 0, 10);
            const duration = parseInt(el.dataset.aosDuration || AOS_DURATION, 10);

            el.style.transitionDuration = duration + 'ms';
            el.style.transitionTimingFunction = AOS_EASING;

            setTimeout(() => {
              el.classList.add('aos-animate');
            }, delay);

            observer.unobserve(el);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: `0px 0px -${AOS_OFFSET}px 0px`,
      }
    );

    elements.forEach((el) => {
      observer.observe(el);
    });
  }

  /* ─── Parallax on hero background ─── */
  function initHeroParallax() {
    const heroBg = document.querySelector('.hero__bg-img');
    if (!heroBg) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const heroHeight = document.querySelector('.hero').offsetHeight;

          if (scrollY < heroHeight) {
            const progress = scrollY / heroHeight;
            heroBg.style.transform = `scale(1.05) translateY(${progress * 30}px)`;
          }

          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ─── Smooth reveal for accent lines ─── */
  function initAccentLines() {
    const lines = document.querySelectorAll('.intro__accent-line');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    lines.forEach((line) => observer.observe(line));
  }

  /* ─── Number counter animation ─── */
  function animateCounter(el, target, duration) {
    let start = 0;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }

  /* ─── Card hover glow effect ─── */
  function initCardGlow() {
    const cards = document.querySelectorAll('.audience-card');

    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', x + '%');
        card.style.setProperty('--mouse-y', y + '%');
      });
    });
  }

  /* ─── Scroll progress indicator ─── */
  function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      height: 3px;
      background: linear-gradient(90deg, #7FFF00, #5EC900);
      z-index: 9999;
      width: 0%;
      transition: width 0.1s linear;
      pointer-events: none;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = progress + '%';
    }, { passive: true });
  }

  /* ─── Stagger animation for list items ─── */
  function initStaggerItems() {
    const staggerGroups = document.querySelectorAll('.steps, .attack-steps, .methodology__stages');

    staggerGroups.forEach((group) => {
      const items = group.children;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              Array.from(items).forEach((item, i) => {
                setTimeout(() => {
                  item.style.opacity = '1';
                  item.style.transform = 'translateY(0)';
                }, i * 120);
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      // Set initial state
      Array.from(items).forEach((item) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      });

      observer.observe(group);
    });
  }

  /* ─── Touch feedback for mobile ─── */
  function initTouchFeedback() {
    const interactives = document.querySelectorAll('.btn, .audience-card, .step, .attack-step');

    interactives.forEach((el) => {
      el.addEventListener('touchstart', () => {
        el.style.opacity = '0.85';
      }, { passive: true });

      el.addEventListener('touchend', () => {
        el.style.opacity = '';
      }, { passive: true });
    });
  }

  /* ─── Lazy image fade-in ─── */
  function initImageFadeIn() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    images.forEach((img) => {
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.6s ease';

      if (img.complete) {
        img.style.opacity = '1';
      } else {
        img.addEventListener('load', () => {
          img.style.opacity = '1';
        });
      }
    });
  }

  /* ─── Smooth section transitions ─── */
  function initSectionTransitions() {
    const sections = document.querySelectorAll('.section');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
          }
        });
      },
      { threshold: 0.05 }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });
  }

  /* ─── Hero text typing effect (subtle) ─── */
  function initHeroSubtitle() {
    const authorTitle = document.querySelector('.hero__author-title');
    if (!authorTitle) return;

    const text = authorTitle.textContent;
    authorTitle.textContent = '';
    authorTitle.style.opacity = '1';

    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        authorTitle.textContent += text[i];
        i++;
      } else {
        clearInterval(timer);
      }
    }, 60);
  }

  /* ─── Initialize all ─── */
  function init() {
    initAOS();
    initHeroParallax();
    initAccentLines();
    initScrollProgress();
    initStaggerItems();
    initTouchFeedback();
    initImageFadeIn();
    initSectionTransitions();

    // Delay hero typing to sync with animation
    setTimeout(initHeroSubtitle, 1400);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
