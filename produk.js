// ==========================
// STATE
// ==========================
let currentKategori = "all";

// ==========================
// RANDOM STOK
// ==========================
function randomStok(){
  return Math.floor(Math.random() * 20) + 5; // 5 - 25
}

// ==========================
// DATA PRODUK
// ==========================
const products = [
  {id:1, nama:"Beras 5kg", harga:65000, kategori:"makanan"},
  {id:2, nama:"Minyak 1L", harga:15000, kategori:"makanan"},
  {id:3, nama:"Gula 1kg", harga:14000, kategori:"makanan"},
  {id:4, nama:"Indomie", harga:3000, kategori:"makanan"},

  // MINUMAN
  {id:5, nama:"Aqua 600ml", harga:4000, kategori:"minuman"},
  {id:6, nama:"Teh Botol", harga:5000, kategori:"minuman"},
  {id:7, nama:"Kopi Sachet", harga:2000, kategori:"minuman"},
  {id:8, nama:"Susu UHT", harga:7000, kategori:"minuman"},

  // SNACK
  {id:9, nama:"Chitato", harga:10000, kategori:"snack"},
  {id:10, nama:"Taro", harga:8000, kategori:"snack"},
  {id:11, nama:"Biskuit Roma", harga:9000, kategori:"snack"},
  {id:12, nama:"Wafer Tango", harga:11000, kategori:"snack"},

  // MAKANAN
  {id:13, nama:"Sarden Kaleng", harga:12000, kategori:"makanan"},
  {id:14, nama:"Kecap Manis", harga:9000, kategori:"makanan"},
  {id:15, nama:"Saos Sambal", harga:8000, kategori:"makanan"},
  {id:16, nama:"Telur 1kg", harga:28000, kategori:"makanan"},

  // OBAT
  {id:17, nama:"Paracetamol", harga:5000, kategori:"obat"},
  {id:18, nama:"Tolak Angin", harga:3000, kategori:"obat"},
  {id:19, nama:"Antangin", harga:3000, kategori:"obat"},
  {id:20, nama:"Vitamin C", harga:10000, kategori:"obat"},

  // LAINNYA
  {id:21, nama:"Sabun Mandi", harga:4000, kategori:"lainnya"},
  {id:22, nama:"Shampo Sachet", harga:2000, kategori:"lainnya"},
  {id:23, nama:"Pasta Gigi", harga:9000, kategori:"lainnya"},
  {id:24, nama:"Deterjen", harga:12000, kategori:"lainnya"}
];

// ==========================
// AUTO STOK (PENTING)
// ==========================
products.forEach(p => {
  p.stok = randomStok();
});

// ==========================
// FORMAT RUPIAH
// ==========================
function rupiah(n){
  return "Rp " + n.toLocaleString("id-ID");
}

// ==========================
// SET KATEGORI
// ==========================
function setKategori(kategori, el){
  currentKategori = kategori;

  document.querySelectorAll(".tab")
    .forEach(t => t.classList.remove("active"));

  el.classList.add("active");

  const keyword = document.getElementById("searchInput")?.value || "";
  renderProduk(keyword);
}

// ==========================
// RENDER PRODUK
// ==========================
function renderProduk(filter = ""){
  const grid = document.getElementById("productGrid");
  const list = document.getElementById("productList");

  if(!grid || !list) return;

  grid.innerHTML = "";
  list.innerHTML = "";

  const filtered = products.filter(p => {
    const cocokNama = p.nama.toLowerCase().includes(filter.toLowerCase());
    const cocokKategori = currentKategori === "all" || p.kategori === currentKategori;
    return cocokNama && cocokKategori;
  });

  filtered.forEach(p=>{

    // ======================
    // GRID (produk utama)
    // ======================
    if(p.id <= 4){
      grid.innerHTML += `
        <div class="product">
          <img src="menu.jpg">
          <h4>${p.nama}</h4>
          <span>${rupiah(p.harga)}</span>
          <button onclick="addCart(${p.id}, this)">Tambah</button>
        </div>
      `;
    }

    // ======================
    // LIST (menu lain)
    // ======================
    else{
      list.innerHTML += `
        <div class="product-row">

          <div class="p-nama">${p.nama}</div>

          <div class="p-qty">
            ${p.stok} pcs
          </div>

          <div class="p-harga">${rupiah(p.harga)}</div>

          <button class="btn-add"
            onclick="addCart(${p.id}, this)">

            <svg viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14"/>
            </svg>

          </button>

        </div>
      `;
    }

  });

  // kalau kosong
  if(filtered.length === 0){
    list.innerHTML = `<p style="text-align:center;color:#888">Produk tidak ditemukan</p>`;
  }
}

// ==========================
// SEARCH
// ==========================
document.addEventListener("input", (e)=>{
  if(e.target.id === "searchInput"){
    renderProduk(e.target.value);
  }
});

// ==========================
// PAGE EVENT
// ==========================
document.addEventListener("pageChange", (e)=>{
  if(e.detail.page === "produk"){
    renderProduk();
  }
});