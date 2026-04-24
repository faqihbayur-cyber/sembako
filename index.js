// ==========================
// NAVIGATION GLOBAL
// ==========================
function goPage(page, el){

  // switch page
  document.querySelectorAll(".page")
    .forEach(p => p.classList.remove("active"));

  const target = document.getElementById("page-" + page);
  if(target) target.classList.add("active");

  // nav active
  document.querySelectorAll(".nav-item")
    .forEach(n => n.classList.remove("active"));

  if(el) el.classList.add("active");

  // trigger render per view
  document.dispatchEvent(new CustomEvent("pageChange", {
    detail: { page }
  }));

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// INIT
document.addEventListener("DOMContentLoaded", ()=>{
  goPage("home", document.querySelector(".nav-item"));
});

// ==========================
// LOCAL STORAGE CART
// ==========================
function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart(){
  const data = localStorage.getItem("cart");
  if(data){
    cart = JSON.parse(data);
  }
}

// panggil saat awal
loadCart();
updateCartCount();


// ==========================
// ADD CART (UPGRADE)
// ==========================
function addCart(id, el){
  const item = cart.find(i=>i.id === id);

  if(item){
    item.qty++;
  } else {
    const p = products.find(p=>p.id === id);
    cart.push({...p, qty:1});
  }

  updateCartCount();
  saveCart();

  bounceCart();
  flyToCart(el); // 🔥 INI DIA
}
function flyToCart(button){

  console.log("FLY RUN");

  const product = button.closest(".product");
  const img = product.querySelector("img");
  const cartIcon = document.querySelector(".nav-item:last-child .icon-wrap");

  if(!img || !cartIcon){
    console.log("ELEMENT NOT FOUND");
    return;
  }

  const imgRect = img.getBoundingClientRect();
  const cartRect = cartIcon.getBoundingClientRect();

  const clone = img.cloneNode(true);
  clone.classList.add("flying-item");

  clone.style.top = imgRect.top + "px";
  clone.style.left = imgRect.left + "px";
  clone.style.width = imgRect.width + "px";
  clone.style.height = imgRect.height + "px";

  document.body.appendChild(clone);

  const deltaX = (cartRect.left + cartRect.width/2) - (imgRect.left + imgRect.width/2);
  const deltaY = (cartRect.top + cartRect.height/2) - (imgRect.top + imgRect.height/2);

  requestAnimationFrame(()=>{
    clone.style.transform = `
      translate(${deltaX}px, ${deltaY - 40}px)
      scale(0.3)
    `;
    clone.style.opacity = "0.3";
  });

  setTimeout(()=>{
    clone.remove();
  },700);
}
// ==========================
// ANIMASI CART ICON
// ==========================
function bounceCart(){
  const icon = document.querySelector(".nav-item:last-child svg");
  if(!icon) return;

  icon.classList.add("bounce");

  setTimeout(()=>{
    icon.classList.remove("bounce");
  },400);
}


// ==========================
// TOAST NOTIF
// ==========================
function showToast(text){
  const el = document.getElementById("toast");

  el.innerText = text;
  el.classList.add("show");

  setTimeout(()=>{
    el.classList.remove("show");
  },2000);
}

// ==========================
// UPDATE BADGE CART
// ==========================
function updateCartCount(){
  const badge = document.getElementById("cartBadge");
  if(!badge) return;

  const total = cart.reduce((sum, item)=> sum + item.qty, 0);

  badge.innerText = total;

  if(total > 0){
    badge.classList.add("show");
  } else {
    badge.classList.remove("show");
  }
}

if("serviceWorker" in navigator){
  window.addEventListener("load", ()=>{
    navigator.serviceWorker.register("sw.js")
      .then(()=> console.log("SW Registered"))
      .catch(err => console.log("SW Error:", err));
  });
}