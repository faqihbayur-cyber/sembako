// ==========================
// STATE CART
// ==========================
let cart = [];

// ==========================
// ADD CART
// ==========================
function addCart(id){
  const item = cart.find(i=>i.id === id);

  if(item){
    item.qty++;
  } else {
    const p = products.find(p=>p.id === id);
    cart.push({...p, qty:1});
  }

  updateCartUI();
}

// ==========================
// UPDATE BADGE + COUNT
// ==========================
function updateCartUI(){
  const total = cart.reduce((a,b)=>a+b.qty,0);

  const count = document.getElementById("cartCount");
  const badge = document.getElementById("cartBadge");

  if(count) count.innerText = total;

  if(badge){
    if(total > 0){
      badge.innerText = total;
      badge.classList.add("show");
    } else {
      badge.classList.remove("show");
    }
  }
}
function updateCartCount(){
  const badge = document.getElementById("cartBadge");
  if(!badge) return;

  const total = cart.reduce((sum, item) => sum + item.qty, 0);

  badge.innerText = total;

  if(total > 0){
    badge.classList.add("show");
  } else {
    badge.classList.remove("show");
  }
}

// ==========================
// RENDER CART
// ==========================
function renderCart(){
  const el = document.getElementById("cartList");
  const totalEl = document.getElementById("totalHarga");

  if(!el || !totalEl) return;

  el.innerHTML = "";
  let total = 0;

  cart.forEach(item=>{
    total += item.harga * item.qty;

    el.innerHTML += `
      <div class="cart-item">

        <div>
          <strong>${item.nama}</strong><br>
          <small>${item.qty} x Rp ${item.harga.toLocaleString("id-ID")}</small>
        </div>

        <div style="display:flex; align-items:center; gap:6px;">
          
          <!-- MINUS -->
          <button onclick="minCart(${item.id})" class="btn-min">-</button>

          <!-- TOTAL -->
          <span>Rp ${(item.harga * item.qty).toLocaleString("id-ID")}</span>

        </div>

      </div>
    `;
  });

  totalEl.innerText = "Total: Rp " + total.toLocaleString("id-ID");
}
function minCart(id){
  const item = cart.find(i=>i.id === id);

  if(!item) return;

  item.qty--;

  if(item.qty <= 0){
    cart = cart.filter(i => i.id !== id);
  }

  updateCartCount();
  renderCart();
  saveCart();
}

// ==========================
// CHECKOUT WA
// ==========================
function checkoutWA(){
  if(cart.length === 0){
    alert("Keranjang kosong!");
    return;
  }

  let text = "Halo, saya mau pesan:%0A";

  cart.forEach(i=>{
    text += `- ${i.nama} (${i.qty}x)%0A`;
  });

  const url = "https://wa.me/6280000000000?text=" + text;
  window.open(url, "_blank");
}

// ==========================
// LISTENER
// ==========================
document.addEventListener("pageChange", (e)=>{
  if(e.detail.page === "cart"){
    renderCart();
  }
});

function openCheckout(){
  if(cart.length === 0){
    alert("Keranjang kosong!");
    return;
  }

  document.getElementById("checkoutPopup").classList.add("show");
}

function closePopup(){
  document.getElementById("checkoutPopup").classList.remove("show");
}

function confirmCheckout(){
  const history = document.getElementById("historyBox");

  let total = 0;

  // header struk
  let html = `
    <div class="history-card">

      <div class="struk-header">
        <h4>Toko Sembako Berkah</h4>
        <small>${new Date().toLocaleString("id-ID")}</small>
      </div>

      <div class="struk-body">
  `;

  // list item
  cart.forEach(item=>{
    const sub = item.harga * item.qty;
    total += sub;

    html += `
      <div class="history-item">
        <div>
          ${item.nama}<br>
          <small>${item.qty} x Rp ${item.harga.toLocaleString("id-ID")}</small>
        </div>
        <span>Rp ${sub.toLocaleString("id-ID")}</span>
      </div>
    `;
  });

  // footer total
  html += `
      </div>

      <div class="struk-footer">
        <div class="history-total">
          <span>Total</span>
          <span>Rp ${total.toLocaleString("id-ID")}</span>
        </div>
      </div>

    </div>
  `;

  history.innerHTML = html + history.innerHTML;

  // reset cart
  cart = [];
  updateCartCount();
  renderCart();
  saveCart();

  closePopup();
}