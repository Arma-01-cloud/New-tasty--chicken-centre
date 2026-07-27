import './style.css';
import { initPhysics } from './physics.js';

// Initialize the Anti-gravity canvas physics and input controller logic when DOM is fully loaded.
document.addEventListener('DOMContentLoaded', () => {
  initPhysics();
  initFormController();
});

function initFormController() {
  const form = document.getElementById('booking-form');
  const nameInput = document.getElementById('name');
  const phoneInput = document.getElementById('phone');
  const addressInput = document.getElementById('address');
  const qtySlider = document.getElementById('quantity');
  const qtyNumber = document.getElementById('quantity-number');
  const tierBadge = document.getElementById('tier-badge');
  const ratePerKgEl = document.getElementById('rate-per-kg');
  const subtotalEl = document.getElementById('chicken-subtotal');
  const discountRow = document.getElementById('discount-row');
  const discountEl = document.getElementById('wholesale-discount');
  const totalEl = document.getElementById('estimated-total');

  const payCards = document.querySelectorAll('.payment-method-card');

  // CONSTANTS
  const RETAIL_RATE = 220; // ₹220 per kg
  const WHOLESALE_RATE = 190; // ₹190 per kg
  const WHOLESALE_THRESHOLD = 10; // Wholesale rate kicks in from 10 kg onwards

  // 1. Synchronize slider and number input
  qtySlider.addEventListener('input', (e) => {
    qtyNumber.value = e.target.value;
    updateCalculations();
  });

  qtyNumber.addEventListener('input', (e) => {
    let val = parseInt(e.target.value);
    if (isNaN(val) || val < 1) val = 1;
    if (val > 1000) val = 1000; // Cap at 1000kg for stability
    qtySlider.value = val <= 50 ? val : 50; // Pin slider max to 50
    updateCalculations();
  });

  qtyNumber.addEventListener('blur', (e) => {
    let val = parseInt(e.target.value);
    if (isNaN(val) || val < 1) val = 1;
    qtyNumber.value = val;
    qtySlider.value = val <= 50 ? val : 50;
    updateCalculations();
  });

  // 2. Control Visual Checked State of Radio Toggle Cards
  function updatePaymentCards() {
    payCards.forEach(card => {
      const radio = card.querySelector('input[type="radio"]');
      const checkedIcon = card.querySelector('.checked-icon');
      const defaultIcon = card.querySelector('.default-icon');
      
      if (radio.checked) {
        card.classList.remove('border-white/20', 'bg-white/10', 'text-white');
        card.classList.add('border-white', 'bg-white', 'text-crimson-700', 'border-2');
        if (checkedIcon) {
          checkedIcon.classList.remove('hidden');
          checkedIcon.classList.add('text-crimson-600');
        }
        if (defaultIcon) defaultIcon.classList.add('hidden');
      } else {
        card.classList.remove('border-white', 'bg-white', 'text-crimson-700', 'border-2');
        card.classList.add('border-white/20', 'bg-white/10', 'text-white');
        if (checkedIcon) {
          checkedIcon.classList.add('hidden');
          checkedIcon.classList.remove('text-crimson-600');
        }
        if (defaultIcon) defaultIcon.classList.remove('hidden');
      }
    });
  }

  payCards.forEach(card => {
    card.addEventListener('click', () => {
      const radio = card.querySelector('input[type="radio"]');
      radio.checked = true;
      updatePaymentCards();
    });
  });

  // Initial update
  updatePaymentCards();

  // 3. Calculate Prices in Real-Time
  function updateCalculations() {
    const qty = parseInt(qtyNumber.value) || 1;
    const isWholesale = qty >= WHOLESALE_THRESHOLD;
    
    // Tier classification
    if (isWholesale) {
      tierBadge.textContent = 'Wholesale';
      tierBadge.className = 'px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wide bg-halal-100 text-halal-800';
      ratePerKgEl.textContent = `₹${WHOLESALE_RATE}.00`;
    } else {
      tierBadge.textContent = 'Retail';
      tierBadge.className = 'px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wide bg-amber-100 text-amber-800';
      ratePerKgEl.textContent = `₹${RETAIL_RATE}.00`;
    }

    // Price details
    const baseSubtotal = qty * RETAIL_RATE;
    const finalRate = isWholesale ? WHOLESALE_RATE : RETAIL_RATE;
    const finalTotal = qty * finalRate;
    const discount = baseSubtotal - finalTotal;

    subtotalEl.textContent = `₹${baseSubtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    
    if (isWholesale && discount > 0) {
      discountRow.classList.remove('hidden');
      discountEl.textContent = `-₹${discount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    } else {
      discountRow.classList.add('hidden');
    }

    totalEl.textContent = `₹${finalTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
  }

  // Initial calculation trigger
  updateCalculations();

  // 4. Form Real-time Validation handlers
  function validateName() {
    const val = nameInput.value.trim();
    const errorEl = document.getElementById('name-error');
    if (val.length < 3) {
      errorEl.classList.remove('hidden');
      nameInput.classList.add('border-yellow-400', 'ring-2', 'ring-yellow-400/30');
      nameInput.classList.remove('border-crimson-400', 'focus:ring-white/20');
      return false;
    } else {
      errorEl.classList.add('hidden');
      nameInput.classList.remove('border-yellow-400', 'ring-2', 'ring-yellow-400/30');
      nameInput.classList.add('border-crimson-400', 'focus:ring-white/20');
      return true;
    }
  }

  function validatePhone() {
    const val = phoneInput.value.trim().replace(/\D/g, ''); // Numeric filter
    const errorEl = document.getElementById('phone-error');
    
    phoneInput.value = val.substring(0, 10); // Clamp to 10 digits

    const isValid = val.length === 10 && /^[6-9]\d{9}$/.test(val);

    if (!isValid) {
      errorEl.classList.remove('hidden');
      phoneInput.classList.add('border-yellow-400', 'ring-2', 'ring-yellow-400/30');
      phoneInput.classList.remove('border-crimson-400', 'focus:ring-white/20');
      return false;
    } else {
      errorEl.classList.add('hidden');
      phoneInput.classList.remove('border-yellow-400', 'ring-2', 'ring-yellow-400/30');
      phoneInput.classList.add('border-crimson-400', 'focus:ring-white/20');
      return true;
    }
  }

  function validateAddress() {
    const val = addressInput.value.trim();
    const errorEl = document.getElementById('address-error');
    if (val.length < 10) {
      errorEl.classList.remove('hidden');
      addressInput.classList.add('border-yellow-400', 'ring-2', 'ring-yellow-400/30');
      addressInput.classList.remove('border-crimson-400', 'focus:ring-white/20');
      return false;
    } else {
      errorEl.classList.add('hidden');
      addressInput.classList.remove('border-yellow-400', 'ring-2', 'ring-yellow-400/30');
      addressInput.classList.add('border-crimson-400', 'focus:ring-white/20');
      return true;
    }
  }

  // Hook real-time validation inputs
  nameInput.addEventListener('input', validateName);
  phoneInput.addEventListener('input', validatePhone);
  addressInput.addEventListener('input', validateAddress);

  // Subtle focus scaling transitions
  [nameInput, phoneInput, addressInput].forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.classList.add('shadow-md', 'shadow-white/10');
    });
    input.addEventListener('blur', () => {
      input.parentElement.classList.remove('shadow-md', 'shadow-white/10');
    });
  });

  // 5. Submit Event Trigger (Validates inputs and compiles text message)
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateName();
    const isPhoneValid = validatePhone();
    const isAddressValid = validateAddress();

    if (!isNameValid || !isPhoneValid || !isAddressValid) {
      const firstError = form.querySelector('.border-yellow-400');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
      return;
    }

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const address = addressInput.value.trim();
    const qty = parseInt(qtyNumber.value) || 1;
    const rate = qty >= WHOLESALE_THRESHOLD ? WHOLESALE_RATE : RETAIL_RATE;
    const total = qty * rate;
    const tier = qty >= WHOLESALE_THRESHOLD ? 'Wholesale' : 'Retail';
    
    let paymentMethod = 'Cash on Delivery';
    const activeRadio = form.querySelector('input[name="payment_method"]:checked');
    if (activeRadio && activeRadio.value === 'UPI') {
      paymentMethod = 'UPI / Card payment on Delivery';
    }

    // Build the WhatsApp formatted template string
    const formattedMessage = 
`🍗 *NEW CHICKEN ORDER* 🍗
-------------------------------------------
👤 *Name:* ${name}
📞 *Mobile:* ${phone}
📍 *Address:* ${address}

📦 *Quantity:* ${qty} kg (${tier})
💰 *Estimated Rate:* ₹${rate}/kg
🚚 *Delivery:* FREE (Chikkamagaluru limits)
-------------------------------------------
💳 *Payment:* ${paymentMethod}
🧾 *Total Payable:* ₹${total.toLocaleString('en-IN')}

_Sent via Online Order Portal._`.trim();

    // Compile Redirect URL (Merchant Phone: 9380888568)
    const whatsappUrl = `https://wa.me/919380888568?text=${encodeURIComponent(formattedMessage)}`;
    
    // Redirect to WhatsApp chat window
    window.open(whatsappUrl, '_blank');
  });
}
