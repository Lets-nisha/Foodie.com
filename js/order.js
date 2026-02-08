 
    // Same JS as before - no changes needed
    function renderOrderSummary() {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const summaryContainer = document.getElementById('dynamicSummaryItems');
      const finalTotal = document.getElementById('finalTotal');
      const orderTotalBtn = document.getElementById('orderTotalBtn');
      
      if (cart.length === 0) {
        summaryContainer.innerHTML = '<p style="text-align: center; color: #666; padding: 1.5rem 0; font-size: 0.9rem;">No items in cart 😢</p>';
        finalTotal.textContent = '0';
        orderTotalBtn.textContent = '0';
        document.querySelector('.place-order-btn').style.display = 'none';
        return;
      }
      
      let subtotal = 0;
      summaryContainer.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        return `
          <div class="summary-item">
            <span>${item.name} x${item.quantity}</span>
            <span>₹${itemTotal.toLocaleString()}</span>
          </div>
        `;
      }).join('');
      
      const deliveryCharge = 50;
      const grandTotal = subtotal + deliveryCharge;
      
      finalTotal.textContent = grandTotal.toLocaleString();
      orderTotalBtn.textContent = grandTotal.toLocaleString();
    }

    function placeOrder(event) {
      event.preventDefault();
      const btn = document.querySelector('.place-order-btn');
      const originalText = btn.innerHTML;
      
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
      btn.disabled = true;
      
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Order Placed Successfully!';
        btn.classList.add('success');
        
        setTimeout(() => {
          alert('🎉 Order placed successfully!\n\nYour food will arrive in 25-30 minutes!\n\nOrder ID: #FOODIE' + Math.floor(Math.random()*10000));
          localStorage.removeItem('cart');
          window.location.href = 'index.html';
        }, 1500);
      }, 2000);
    }

    document.addEventListener('DOMContentLoaded', renderOrderSummary);
 