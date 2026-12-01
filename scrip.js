// ===== DATA MENU =====
const menus = [
  { id: 1, name: 'Original Coklat Lumer', desc: 'Classic, paling banyak dipesan.', price: 15000, cat: 'coklat', img: 'kue-balok.jpg' },
  { id: 2, name: 'Keju Lumer', desc: 'Gurih, kejunya meleleh.', price: 17000, cat: 'keju', img: 'kue-balok.jpg' },
  { id: 3, name: 'Double Coklat + Keju', desc: 'Manis gurih, porsi puas.', price: 20000, cat: 'coklat', img: 'kue-balok.jpg' },
];

// ===== STATE =====
let cart = {}; // contoh: {1: 2, 3: 1} artinya menu id 1 jumlah 2
let currentFilter = 'all';

// ===== HELPER =====
function formatRp(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

function showToast(text) {
  const t = document.getElementById('toast');
  t.textContent = text;
  t.style.display = 'block';
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => t.style.display = 'none', 1800);
}

// ===== RENDER MENU =====
function renderMenu() {
  const list = document.getElementById('menuList');
  const filtered = menus.filter(m => currentFilter === 'all' || m.cat === currentFilter);

  list.innerHTML = filtered.map(m => `
    <article class="item">
      <img src="${m.img}" alt="${m.name}">
      <div class="item-body">
        <h3>${m.name}</h3>
        <p>${m.desc}</p>
        <div class="qty">
          <button onclick="changeQty(${m.id}, -1)">-</button>
          <b>${cart[m.id] || 0}</b>
          <button onclick="changeQty(${m.id}, 1)">+</button>
        </div>
        <div class="item-foot">
          <span>${formatRp(m.price)}</span>
          <button class="btn btn-dark" onclick="changeQty(${m.id}, 1)">Tambah</button>
        </div>
      </div>
    </article>
  `).join('');
}

// ===== CART =====
function changeQty(id, delta) {
  cart[id] = Math.max(0, (cart[id] || 0) + delta);
  if (cart[id] === 0) delete cart[id];

  renderMenu();
  updateCart();

  const menu = menus.find(m => m.id === id);
  showToast(delta > 0 ? menu.name + ' ditambah' : menu.name + ' dikurangi');
}

function updateCart() {
  let totalItem = 0;
  let totalHarga = 0;

  for (let id in cart) {
    const menu = menus.find(m => m.id == id);
    totalItem += cart[id];
    totalHarga += cart[id] * menu.price;
  }

  const bar = document.getElementById('cartBar');
  if (totalItem === 0) {
    bar.style.display = 'none';
    return;
  }

  bar.style.display = 'flex';
  document.getElementById('cartText').textContent = totalItem + ' item dipilih';
  document.getElementById('cartTotal').textContent = formatRp(totalHarga);
}

function resetCart() {
  cart = {};
  renderMenu();
  updateCart();
  showToast('Keranjang dikosongkan');
}

// ===== FILTER =====
function filterMenu(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.filter button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu();
}

// ===== CHECKOUT WA =====
function checkoutWA() {
  let pesan = 'Halo, saya mau pesan Kue Balok:%0A';
  let total = 0;

  for (let id in cart) {
    const menu = menus.find(m => m.id == id);
    const sub = cart[id] * menu.price;
    total += sub;
    pesan += `- ${menu.name} x ${cart[id]} = ${formatRp(sub)}%0A`;
  }

  pesan += `Total: ${formatRp(total)}`;

  // Ganti dengan nomor WA kamu, contoh: 6281234567890
  const nomorWA = '6281234567890';
  window.open(`https://wa.me/${nomorWA}?text=${pesan}`, '_blank');
}

// ===== JALAN PERTAMA KALI =====
renderMenu();