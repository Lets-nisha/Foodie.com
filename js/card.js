 
    // Cart functionality - Perfect integration with main site
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function renderCart() {
      const cartItems = document.getElementById('cartItems');
      const totalPrice = document.getElementById('totalPrice');
      const checkoutBtn = document.getElementById('checkoutBtn');
      
      if (cart.length === 0) {
        cartItems.innerHTML = `
         <div class="cart-empty">
  <div class="empty-cart-icon">
    <i class="fas fa-shopping-cart"></i>
     
  </div>
  <h3>Your Cart is Empty</h3>
  <p>Add some delicious items from the menu to get started!</p>
  <a href="index.html" class="checkout-btn empty-btn">
    <i class="fas fa-utensils"></i>
    <span>Continue Shopping</span>
    <div class="btn-wave"></div>
  </a>
  <div class="empty-foods">
    <span>🥪</span><span>🍕</span><span>🍜</span><span>🌮</span>
  </div>
</div>

        `;
        totalPrice.textContent = '0';
        checkoutBtn.style.display = 'none';
        return;
      }
      
      let total = 0;
      cartItems.innerHTML = cart.map((item, index) => {
        total += item.price * item.quantity;
        return `
          <div class="cart-item">
            <img src="${item.image || 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=100&h=100&fit=crop'}" alt="${item.name}">
            <div class="cart-item-details">
              <h4>${item.name}</h4>
              <p>₹${item.price.toLocaleString()}</p>
              <span class="item-price-per">per item</span>
            </div>
            <div class="quantity-controls">
              <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
              <span class="quantity">${item.quantity}</span>
              <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeItem(${index})" title="Remove item">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        `;
      }).join('');
      
      totalPrice.textContent = total.toLocaleString();
      checkoutBtn.style.display = 'block';
      localStorage.setItem('cart', JSON.stringify(cart));
    }

    function updateQuantity(index, change) {
      cart[index].quantity += change;
      if (cart[index].quantity <= 0) {
        if (confirm('Remove this item from cart?')) {
          cart.splice(index, 1);
        } else {
          cart[index].quantity = 1;
        }
      }
      renderCart();
    }

    function removeItem(index) {
      if (confirm('Remove this item?')) {
        cart.splice(index, 1);
        renderCart();
      }
    }

    // Initialize cart on page load
    document.addEventListener('DOMContentLoaded', renderCart);
   


    


// RTL Typing animation texts
const texts = [
  "🍕 Pizza in 25 mins",
  "🍔 Burgers Delivered", 
  "🥡 Fresh & Hot Food",
  "🚀 Lightning Fast",
  "⭐ 4.8 Star Rating"
];

let textIndex = 0;
let charIndex = 0;
const typedText = document.querySelector('.typed-text');
const cursor = document.querySelector('.cursor');

function typeWriter() {
  if (charIndex < texts[textIndex].length) {
    // Right to Left - last character se start
    typedText.textContent = texts[textIndex].slice(0, charIndex + 1);
    charIndex++;
    setTimeout(typeWriter, 100);
  } else {
    setTimeout(eraseText, 2000);
  }
}

