
let allProducts = [
    { id: 1, name: "Смартфон iPhone 15", price: 129990, image: "C:/Users/ghgse/Desktop/nurzhol/images/Smartfon.jpg", description: "Флагманский смартфон Apple с отличной камерой", category: "Электроника" },
    { id: 2, name: "Смартфон Samsung Galaxy S24", price: 89990, image: "images/Smar2tfon.jpg", description: "Мощный Android-смартфон с суперэкраном", category: "Электроника" },
    { id: 3, name: "Ноутбук MacBook Air M3", price: 149990, image: "images/Smartfo3n.jpg", description: "Лёгкий и производительный ноутбук", category: "Электроника" },
    { id: 4, name: "Беспроводные наушники AirPods Pro", price: 24990, image: "images/Smar4tfon.jpg", description: "Шумоподавление и отличный звук", category: "Аксессуары" },
    { id: 5, name: "Фитнес-браслет Xiaomi Smart Band 9", price: 4990, image: "images/Smar5tfon.jpg", description: "Отслеживание активности и пульса", category: "Аксессуары" },
    { id: 6, name: "Футболка Adidas Originals", price: 3990, image: "images/Smar7tfon.jpg", description: "Классическая стильная футболка", category: "Одежда" },
    { id: 7, name: "Джинсы Levi's 501", price: 5990, image: "images/Smar6tfon.jpg", description: "Оригинальные прямые джинсы", category: "Одежда" },
    { id: 8, name: "Кроссовки Nike Air Force 1", price: 12990, image: "images/Smar8tfon.jpg", description: "Легендарные белые кроссовки", category: "Одежда" }
];

let cart = [];

// Работа с корзиной
function loadCart() {
    const saved = localStorage.getItem('cart');
    cart = saved ? JSON.parse(saved) : [];
}
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    updateCartCount();
    alert(`✅ ${product.name} добавлен в корзину!`);
}
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartCount();
    renderCart();
}
function updateQuantity(id, newQty) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity = parseInt(newQty);
        if (item.quantity < 1) removeFromCart(id);
    }
    saveCart();
    updateCartCount();
    renderCart();
}
function calculateTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
function getCartCount() {
    return cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
}
function updateCartCount() {
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.textContent = getCartCount();
}

// Отрисовка каталога
function renderProducts(products) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';
    if (products.length === 0) {
        container.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:50px;font-size:1.2rem;">Товары не найдены 😔</p>`;
        return;
    }
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="card-content">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="price">${product.price.toLocaleString('ru-RU')} ₸</div>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">Добавить в корзину</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function filterProducts() {
    const searchTerm = document.getElementById('search').value.toLowerCase().trim();
    const selectedCategory = document.getElementById('category-filter').value;
    const filtered = allProducts.filter(product => {
        const matchSearch = !searchTerm || product.name.toLowerCase().includes(searchTerm);
        const matchCategory = !selectedCategory || product.category === selectedCategory;
        return matchSearch && matchCategory;
    });
    renderProducts(filtered);
}

// Отрисовка корзины
function renderCart() {
    const container = document.getElementById('cart-container');
    if (cart.length === 0) {
        container.innerHTML = `
            <p style="text-align:center;padding:60px;font-size:1.3rem;">
                Корзина пуста 🛒<br>
                <a onclick="showSection('catalog')" style="color:#00bfff;cursor:pointer;">Перейти в каталог</a>
            </p>`;
        document.getElementById('total-price').textContent = '0 ₸';
        return;
    }
    let html = `<div style="display:flex;flex-direction:column;gap:15px;">`;
    cart.forEach(item => {
        html += `
            <div class="cart-item">
                <img src="/( {item.image}" alt=" /){item.name}">
                <div style="flex:1;">
                    <h3>${item.name}</h3>
                    <p>${item.price.toLocaleString('ru-RU')} ₸ × ${item.quantity}</p>
                </div>
                <div style="text-align:right;">
                    <div style="margin-bottom:10px;">
                        <button onclick="updateQuantity(${item.id}, ${item.quantity - 1});" style="width:32px;height:32px;">–</button>
                        <span style="margin:0 12px;font-size:1.2rem;">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, ${item.quantity + 1});" style="width:32px;height:32px;">+</button>
                    </div>
                    <button onclick="removeFromCart(${item.id})" class="btn btn-danger">Удалить</button>
                </div>
            </div>`;
    });
    html += `</div>`;
    container.innerHTML = html;
    const total = calculateTotal();
    document.getElementById('total-price').textContent = total.toLocaleString('ru-RU') + ' ₸';
}

// Оформление заказа
function placeOrder(e) {
    e.preventDefault();
    if (cart.length === 0) {
        alert('Корзина пуста!');
        return;
    }
    const name = document.getElementById('name').value.trim();
    const total = calculateTotal();
    alert(`🎉 Спасибо, ${name}!/n/nВаш заказ успешно оформлен!/nОбщая сумма: ${total.toLocaleString('ru-RU')} ₸/n/nКорзина очищена.`);
    cart = [];
    saveCart();
    updateCartCount();
    renderCart();
    showSection('home');
    document.getElementById('order-form').reset();
}

// Переключение секций
function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(section).classList.add('active');
    if (section === 'catalog') renderProducts(allProducts);
    if (section === 'cart') renderCart();
}

// Инициализация
function init() {
    loadCart();
    updateCartCount();

    // Заполняем фильтр категорий
    const categories = [...new Set(allProducts.map(p => p.category))];
    const select = document.getElementById('category-filter');
    categories.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = cat;
        select.appendChild(opt);
    });

    showSection('home');
    console.log('%c✅ Интернет-магазин (HTML + CSS + JS) загружен!', 'color:#00bfff;font-weight:bold');
}

window.onload = init;