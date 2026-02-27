const products = [
    { id: 1, name: "iPhone 15 Pro Max", price: 75000, img: "https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=500" },
    { id: 2, name: "iPhone 15 Pro", price: 65000, img: "https://images.unsplash.com/photo-1695048133142-1a20484d256e?q=80&w=500" },
    { id: 3, name: "iPhone 14 Plus", price: 48000, img: "https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?q=80&w=500" },
    { id: 4, name: "iPhone 13 Mini", price: 28000, img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=500" }
];

let cart = [];

function render() {
    const list = document.querySelector('.products-grid');
    list.innerHTML = products.map(p => `
        <div class="product-card animate__animated animate__zoomIn">
            <img src="${p.img}" alt="${p.name}">
            <div style="padding:20px; text-align:center;">
                <h3>${p.name}</h3>
                <h4 style="color:#0066cc; font-size:1.3rem;">${p.price.toLocaleString()} جنيه</h4>
                <button class="add-btn" onclick="addToCart(${p.id})">إضافة للحقيبة</button>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateUI();
}

function updateUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const itemsDiv = document.getElementById('cart-items');
    itemsDiv.innerHTML = cart.map((i, index) => `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; padding-bottom:10px; border-bottom:1px solid #eee;">
            <span>${i.name}</span>
            <button onclick="remove(${index})" style="color:red; border:none; background:none; cursor:pointer;"><i class="fas fa-trash"></i></button>
        </div>
    `).join('');
    const total = cart.reduce((sum, i) => sum + i.price, 0);
    document.getElementById('cart-total').innerText = total.toLocaleString();
}

function remove(index) {
    cart.splice(index, 1);
    updateUI();
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

document.addEventListener('DOMContentLoaded', render);