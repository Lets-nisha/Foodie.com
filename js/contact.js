 
    // SMOOTH PAGE LOAD ANIMATIONS
    gsap.timeline()
      .to(".header", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
      })
      .to(".contact-container", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
      }, "-=0.4")
      .to(".contact-info", {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.7)"
      }, "-=0.6")
      .to(".contact-form", {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.7)"
      }, "-=0.4");

    // FORM SUBMIT ANIMATION
    document.getElementById('contactForm').addEventListener('submit', function(e) {
      e.preventDefault();
      
      const btn = this.querySelector('.submit-btn');
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
      
      gsap.to(btn, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1
      });
      
      setTimeout(() => {
        gsap.fromTo(this, 
          { scale: 1, opacity: 1 },
          { scale: 0.9, opacity: 0, duration: 0.5, ease: "power2.inOut" }
        );
        document.getElementById('successMsg').classList.add('show');
        
        gsap.from("#successMsg", {
          scale: 0.8,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(1.7)"
        });
      }, 1500);
    });

    function resetForm() {
      document.getElementById('contactForm').style.display = 'block';
      document.getElementById('contactForm').reset();
      document.getElementById('successMsg').classList.remove('show');
      document.querySelector('.submit-btn').innerHTML = 'Send <i class="fas fa-paper-plane"></i>';
      document.querySelector('.submit-btn').disabled = false;
      
      gsap.from(".form-group", {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: "back.out(1.7)"
      });
    }
 