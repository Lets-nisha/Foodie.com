 
    // PAGE LOAD ANIMATION
    gsap.to(".container", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "back.out(1.7)"
    });

    // HEADER LOGO BOUNCE
    gsap.from(".logo-section i", {
      scale: 0,
      rotation: -180,
      duration: 0.8,
      delay: 0.3,
      ease: "back.out(1.7)"
    });

    gsap.from(".logo-text", {
      scale: 0,
      duration: 0.6,
      delay: 0.5,
      ease: "back.out(1.7)"
    });

    function showTab(tabName) {
      const tabs = document.querySelectorAll('.menu-tab');
      const buttons = document.querySelectorAll('.tab-btn');
      
      buttons.forEach(btn => btn.classList.remove('active'));
      event.target.classList.add('active');
      
      tabs.forEach(tab => tab.classList.remove('active'));
      const targetTab = document.getElementById(tabName);
      targetTab.classList.add('active');

      // ANIMATED TAB TRANSITION
      gsap.fromTo(targetTab.querySelectorAll('.menu-item'), 
        {
          opacity: 0,
          x: -50,
          scale: 0.95
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)"
        }
      );
    }

    // INITIAL PIZZA TAB ANIMATION
    window.addEventListener('load', () => {
      gsap.fromTo(document.querySelectorAll('#pizza .menu-item'), 
        {
          opacity: 0,
          x: -50,
          scale: 0.95
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "back.out(1.7)"
        }
      );
    });

    // FLOATING OFFER BANNER
    gsap.to(".offer-banner", {
      yoyo: true,
      repeat: -1,
      y: -5,
      duration: 2,
      ease: "power1.inOut"
    });
  