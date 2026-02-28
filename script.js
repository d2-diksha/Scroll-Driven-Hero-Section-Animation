(function() {
  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);
  
  // ===== 1. INITIAL LOAD ANIMATION =====
  const letters = document.querySelectorAll('.headline-letter');
  const stats = document.querySelectorAll('.stat-item');
  
  // Set initial state
  gsap.set(letters, { opacity: 0, y: 50 });
  gsap.set(stats, { opacity: 0, y: 30 });
  
  // Master timeline for intro
  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    delay: 0.3 // Subtle delay
  });
  
  // Headline staggered reveal (each letter fades in)
  tl.to(letters, {
    opacity: 1,
    y: 0,
    duration: 1.2,
    stagger: 0.04,
    ease: 'back.out(1.4)' // Premium feel
  })
  // Statistics animate one by one
  .to(stats, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power2.out'
  }, '-=0.6'); // Overlap for smoothness
  
  // ===== 2. SCROLL-BASED ANIMATION (Core Feature) =====
  const car = document.getElementById('car');
  const progressBar = document.getElementById('progressBar');
  
  // Car moves smoothly based on scroll progress
  gsap.to(car, {
    x: -700,        // Move left across screen
    y: -20,         // Lift slightly
    rotation: -3,   // Subtle tilt
    scale: 1.1,     // Slight zoom
    
    // Premium easing for natural feel
    ease: 'power3.inOut',
    
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.8,    // Smooth follow (higher = more inertia)
      invalidateOnRefresh: true,
      
      // Update progress bar
      onUpdate: (self) => {
        const progress = self.progress * 100;
        progressBar.style.width = progress + '%';
      }
    }
  });
  
  // Wheels rotation (additional detail)
  const wheels = document.querySelectorAll('circle[fill="#2b2b2b"]');
  gsap.to(wheels, {
    rotation: 720,
    transformOrigin: 'center center',
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    }
  });
  
  // ===== 3. PERFORMANCE OPTIMIZATIONS =====
  
  // Responsive scaling
  function handleResize() {
    if (window.innerWidth < 768) {
      gsap.set(car, { scale: 0.5 });
    } else {
      gsap.set(car, { scale: 1 });
    }
    ScrollTrigger.refresh(); // Recalculate on resize
  }
  
  window.addEventListener('resize', handleResize);
  handleResize();
  
  // Refresh on load
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
  
  // ===== 4. ADDITIONAL PREMIUM TOUCHES =====
  
  // Subtle floating animation (doesn't interfere with scroll)
  gsap.to(car, {
    y: '-=15',
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
  
  // Headlight glow
  const headlight = document.querySelector('circle[fill="url(#headlightGradient)"]');
  if (headlight) {
    gsap.to(headlight, {
      attr: { r: 22 },
      opacity: 0.9,
      repeat: -1,
      yoyo: true,
      duration: 1,
      ease: 'sine.inOut'
    });
  }
  
  // Taillight glow
  const taillight = document.querySelector('circle[fill="url(#taillightGradient)"]');
  if (taillight) {
    gsap.to(taillight, {
      attr: { r: 20 },
      opacity: 0.9,
      repeat: -1,
      yoyo: true,
      duration: 0.8,
      ease: 'sine.inOut'
    });
  }
  
})();