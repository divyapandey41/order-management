// Add to Cart
function addToCart(name, price) {
  const quantity = parseInt(prompt(`Enter quantity for ${name}:`, "1")) || 1;

  showToast(`${quantity} × ${name} added to cart!`);
  updateCartTotal();
}

// Toast Notification
function showToast(message) {
  const toastContainer = document.getElementById("toast-container");
  if (!toastContainer) {
    const container = document.createElement("div");
    container.id = "toast-container";
    container.style.position = "fixed";
    container.style.bottom = "20px";
    container.style.right = "20px";
    container.style.zIndex = "9999";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.style.background = "#4BB543";
  toast.style.color = "#fff";
  toast.style.padding = "12px 20px";
  toast.style.marginTop = "10px";
  toast.style.borderRadius = "8px";
  toast.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
  toast.innerHTML = `<strong>✔</strong> ${message}`;

  document.getElementById("toast-container").appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

// Remove Item from Cart 
function removeItem(button) {
  const item = button.closest(".cart-item");
  if (item) {
    item.remove();
    updateCartTotal();
  }
}

// Update Cart Subtotal
function updateCartTotal() {
  const items = document.querySelectorAll(".cart-item");
  let subtotal = 0;

  items.forEach(item => {
    const price = parseFloat(item.querySelector("p").textContent.replace("₹", ""));
    const qty = parseInt(item.querySelector("input[type='number']").value);
    subtotal += price * qty;
  });

  document.getElementById("subtotal").textContent = `₹${subtotal.toFixed(2)}`;
}

// Run on page load
document.addEventListener("DOMContentLoaded", updateCartTotal);

// Place Order
function placeOrder(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const city = document.getElementById("city").value.trim();
  const state = document.getElementById("state").value.trim();
  const pincode = document.getElementById("pincode").value.trim();

  // Show popup
  const popup = document.getElementById("orderPopup");
  if (popup) {
    popup.style.display = "flex";
  } else {
    alert("Your order is confirmed! 🎉");
  }

  // Close popup
  const closeBtn = document.getElementById("closePopup");
  if (closeBtn) {
    closeBtn.onclick = function() {
      popup.style.display = "none";
      window.location.href = "order-list.html"; 
    };
  }
}


