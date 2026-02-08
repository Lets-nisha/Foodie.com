

 
    // Mobile menu toggle
    function toggleMobileMenu() {
      document.getElementById('mainNav').classList.toggle('active');
    }

    // Close menu on outside click
    document.addEventListener('click', function(e) {
      const nav = document.getElementById('mainNav');
      const btn = document.querySelector('.mobile-menu-btn');
      if (!nav.contains(e.target) && !btn.contains(e.target)) {
        nav.classList.remove('active');
      }
    });

    // Smooth scroll for nav links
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
        document.getElementById('mainNav').classList.remove('active');
      });
    });

    // Typing animation
    const texts = ["🍕 Pizza in 25 mins", "🍔 Burgers Delivered", "🥡 Fresh & Hot Food", "🚀 Lightning Fast", "⭐ 4.8 Star Rating"];
    let textIndex = 0, charIndex = 0;
    const typedText = document.querySelector('.typed-text');

    function typeWriter() {
      if (charIndex < texts[textIndex].length) {
        typedText.textContent = texts[textIndex].slice(0, charIndex + 1);
        charIndex++;
        setTimeout(typeWriter, 100);
      } else {
        setTimeout(eraseText, 2000);
      }
    }

    function eraseText() {
      if (charIndex > 0) {
        typedText.textContent = texts[textIndex].slice(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseText, 50);
      } else {
        textIndex = (textIndex + 1) % texts.length;``
        setTimeout(typeWriter, 500);
      }
    }

    // Counter animation
    function animateCounters() {
      const counters = document.querySelectorAll('.counter');
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 100;
        let current = 0;
        const updateCounter = () => {
          if (current < target) {
            current += increment;
            counter.textContent = current < 10 ? current.toFixed(1) : Math.floor(current);
            setTimeout(updateCounter, 20);
          } else {
            counter.textContent = target;
          }
        };
        updateCounter();
      });
    }

    // Cart functionality
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function addToCart(name, price, button) {
      const existingItem = cart.find(item => item.name === name);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({ name, price, quantity: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();

      const originalText = button.innerHTML;
      button.innerHTML = '<i class="fas fa-check"></i> Added!';
      button.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
      button.disabled = true;

      setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = 'linear-gradient(45deg, #ff6b6b, #ffd93d)';
        button.disabled = false;
      }, 1500);

      showToast(`${name} added to cart!`);
    }

    function updateCartCount() {
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      const cartCount = document.getElementById('cartCount');
      if (cartCount) {
        cartCount.textContent = totalItems;
        if (totalItems > 0) {
          cartCount.style.display = 'flex';
        }
      }
    }

    function goToCart() {
      if (cart.length > 0) {
        window.location.href = 'cart.html';
      } else {
        alert('Your cart is empty! Add some delicious food first 🍕');
      }
    }

    function scrollToMenu() {
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
      // document.location('menu.html')
    }

    function GoTOMenu() {
    // menu.html पर redirect कर देगा
    window.location.href = 'menu.html';
}

    function startOrder() {
      document.querySelector('.order-btn').innerHTML = 
        '<i class="fas fa-spinner fa-spin"></i> <span>Redirecting...</span>';
      setTimeout(() => {
        scrollToMenu();
      }, 1500);
    }

    function showToast(message) {
      const toast = document.createElement('div');
      toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, #ff6b6b, #ffd93d);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
        font-weight: 600;
      `;
      toast.textContent = message;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }

    // Search functionality
    document.addEventListener('DOMContentLoaded', function () {
      const searchInput = document.getElementById('searchInput');
      if (searchInput) {
        searchInput.addEventListener('input', function (e) {
          const searchTerm = e.target.value.toLowerCase();
          const cards = document.querySelectorAll('.card');
          cards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            if (title.includes(searchTerm) || searchTerm === '') {
              card.style.display = 'block';
              card.style.animation = 'fadeInUp 0.5s ease';
            } else {
              card.style.display = 'none';
            }
          });
        });
      }

      updateCartCount();
      setTimeout(typeWriter, 1000);
      setTimeout(animateCounters, 2000);
    });
 