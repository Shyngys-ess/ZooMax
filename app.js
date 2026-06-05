// Вшитая база данных товаров (30 штук), чтобы проект работал без локального сервера
const PRODUCTS_DB = [
  { "id": 1, "name": "Сухой корм Royal Canin Maxi Adult для собак 15кг", "price": 32000, "category": "Для собак", "brand": "Royal Canin", "rating": 4.9, "img": "https://images.unsplash.com/photo-1585499193151-0f50d54c4e1c?w=400&q=80" },
  { "id": 2, "name": "Сухой корм Hill's Science Plan для щенков 2.5кг", "price": 11500, "category": "Для собак", "brand": "Hills", "rating": 4.8, "img": "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&q=80" },
  { "id": 3, "name": "Игрушка Мяч неубиваемый для средних собак", "price": 2500, "category": "Игрушки", "brand": "Kong", "rating": 4.7, "img": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400&q=80" },
  { "id": 4, "name": "Влажный корм Monge Dog Monoprotein фрукты 400г", "price": 1200, "category": "Для собак", "brand": "Monge", "rating": 4.6, "img": "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&q=80" },
  { "id": 5, "name": "Лакомство Деревенские лакомства Утиные дольки 100г", "price": 1800, "category": "Лакомства", "brand": "Деревенские Лакомства", "rating": 4.9, "img": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80" },
  { "id": 6, "name": "Сухой корм Whiskas с говядиной для кошек 1.9кг", "price": 4200, "category": "Для кошек", "brand": "Whiskas", "rating": 4.2, "img": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80" },
  { "id": 7, "name": "Сухой корм Royal Canin Fit 32 для кошек 4кг", "price": 16800, "category": "Для кошек", "brand": "Royal Canin", "rating": 4.9, "img": "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=400&q=80" },
  { "id": 8, "name": "Наполнитель силикагелевый Fresh Step 5л", "price": 5400, "category": "Наполнители", "brand": "Fresh Step", "rating": 4.8, "img": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&q=80" },
  { "id": 9, "name": "Древесный наполнитель Чистые Лапки 10л", "price": 1800, "category": "Наполнители", "brand": "Чистые Лапки", "rating": 4.5, "img": "https://images.unsplash.com/photo-1569591159212-b02ea8a9f239?w=400&q=80" },
  { "id": 10, "name": "Влажный корм Pro Plan Nutrisavour для кошек", "price": 450, "category": "Для кошек", "brand": "Pro Plan", "rating": 4.7, "img": "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&q=80" },
  { "id": 11, "name": "Корм Little One для хомяков 400г", "price": 1500, "category": "Грызуны", "brand": "Little One", "rating": 4.8, "img": "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&q=80" },
  { "id": 12, "name": "Клетка для грызунов двухъярусная с колесом", "price": 12500, "category": "Грызуны", "brand": "ZooMarket", "rating": 4.4, "img": "https://images.unsplash.com/photo-1527362950785-f487a7c1fe48?w=400&q=80" },
  { "id": 13, "name": "Корм Rio для волнистых попугаев 500г", "price": 1600, "category": "Птицы", "brand": "Rio", "rating": 4.9, "img": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80" },
  { "id": 14, "name": "Корм TetraMin Flakes для всех видов рыб 100мл", "price": 2100, "category": "Аквариум", "brand": "Tetra", "rating": 4.8, "img": "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=400&q=80" },
  { "id": 15, "name": "Капли от блох и клещей Барс для кошек", "price": 1400, "category": "Ветаптека", "brand": "АВЗ", "rating": 4.6, "img": "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=400&q=80" },
  { "id": 16, "name": "Ошейник против блох Foresto для мелких собак", "price": 18500, "category": "Ветаптека", "brand": "Bayer", "rating": 4.9, "img": "https://images.unsplash.com/photo-1544568100-847a948585b9?w=400&q=80" },
  { "id": 17, "name": "Когтеточка-столбик с помпоном бежевая", "price": 8900, "category": "Аксессуары", "brand": "ZooMarket", "rating": 4.7, "img": "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400&q=80" },
  { "id": 18, "name": "Переноска пластиковая Gulliver до 6кг", "price": 11000, "category": "Аксессуары", "brand": "Stefanplast", "rating": 4.8, "img": "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&q=80" },
  { "id": 19, "name": "Сухой корм Hills Science Plan Oral Care для кошек", "price": 14200, "category": "Для кошек", "brand": "Hills", "rating": 4.7, "img": "https://images.unsplash.com/photo-1569591159212-b02ea8a9f239?w=400&q=80" },
  { "id": 20, "name": "Влажный корм Whiskas паштет с курицей 85г", "price": 220, "category": "Для кошек", "brand": "Whiskas", "rating": 4.1, "img": "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&q=80" },
  { "id": 21, "name": "Витамины 8in1 Excel Multi Vitamin для собак", "price": 6800, "category": "Ветаптека", "brand": "8in1", "rating": 4.9, "img": "https://images.unsplash.com/photo-1608454367599-c1139e60be67?w=400&q=80" },
  { "id": 22, "name": "Шампунь Луговой для кошек и собак", "price": 1200, "category": "Ветаптека", "brand": "АВЗ", "rating": 4.5, "img": "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=400&q=80" },
  { "id": 23, "name": "Поводок-рулетка Flexi New Classic S 5м", "price": 7900, "category": "Аксессуары", "brand": "Flexi", "rating": 4.9, "img": "https://images.unsplash.com/photo-1544568100-847a948585b9?w=400&q=80" },
  { "id": 24, "name": "Миска металлическая на резиновом основании", "price": 1500, "category": "Аксессуары", "brand": "ZooMarket", "rating": 4.6, "img": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400&q=80" },
  { "id": 25, "name": "Лакомство Шашлычок из курицы для собак", "price": 1400, "category": "Лакомства", "brand": "Titbit", "rating": 4.7, "img": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80" },
  { "id": 26, "name": "Сухой корм Monge Cat Hairball 1.5кг", "price": 8200, "category": "Для кошек", "brand": "Monge", "rating": 4.8, "img": "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80" },
  { "id": 27, "name": "Мягкое место-лежанка уютная Соня", "price": 13500, "category": "Аксессуары", "brand": "ZooMarket", "rating": 4.8, "img": "https://images.unsplash.com/photo-1591584563745-f3f4be38f322?w=400&q=80" },
  { "id": 28, "name": "Спрей Меткий Кот для приучения к лотку", "price": 1100, "category": "Ветаптека", "brand": "АВЗ", "rating": 4.0, "img": "https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&q=80" },
  { "id": 29, "name": "Корм для средних попугаев Rio 1кг", "price": 2900, "category": "Птицы", "brand": "Rio", "rating": 4.9, "img": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80" },
  { "id": 30, "name": "Аквариумный фильтр Aquael Fan Filter Mini", "price": 9500, "category": "Аквариум", "brand": "Aquael", "rating": 4.7, "img": "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=400&q=80" }
];

// Глобальный State системы
let state = {
    products: PRODUCTS_DB, // Данные берутся мгновенно
    currentUser: null,
    cart: [], 
    favorites: [], 
    selectedCity: "Алматы",
    filters: { category: "Все", brand: "Все", maxPrice: 40000, search: "" }
};

const UNIQUE_CATEGORIES = ["Все", "Для собак", "Для кошек", "Грызуны", "Птицы", "Аквариум", "Корма", "Наполнители", "Лакомства", "Игрушки", "Аксессуары", "Ветаптека"];
const UNIQUE_BRANDS = ["Все", "Royal Canin", "Hills", "Whiskas", "Monge", "Pro Plan", "ZooMarket", "АВЗ"];

// ================= ИНИЦИАЛИЗАЦИЯ ПРИЛОЖЕНИЯ =================
const App = {
    init() {
        // Проверка авторизационной сессии
        const sessionUser = localStorage.getItem("zoopt_session");
        if (sessionUser) {
            state.currentUser = JSON.parse(sessionUser);
        }

        // Загрузка персональных настроек (город, корзина, избранное)
        App.loadUserScopedData();

        // Привязка событий элементов управления
        document.getElementById("citySelect").addEventListener("change", (e) => App.changeCity(e.target.value));
        document.getElementById("filterPriceRange").addEventListener("input", (e) => {
            state.filters.maxPrice = Number(e.target.value);
            document.getElementById("priceRangeValue").innerText = e.target.value + " ₸";
            UI.renderCatalog();
        });
        document.getElementById("searchInput").addEventListener("keypress", (e) => {
            if (e.key === "Enter") App.handleSearch();
        });

        // Первичный рендеринг интерфейса
        UI.buildFilterPanelElements();
        UI.renderQuickCategories();
        UI.renderHits();
        UI.renderCatalog();
        UI.updateBadges();
        Auth.updateHeaderAuthBtn();
    },

    loadUserScopedData() {
        if (state.currentUser) {
            const email = state.currentUser.email;
            state.selectedCity = localStorage.getItem(`zoopt_city_${email}`) || "Алматы";
            state.cart = JSON.parse(localStorage.getItem(`zoopt_cart_${email}`)) || [];
            state.favorites = JSON.parse(localStorage.getItem(`zoopt_favs_${email}`)) || [];
        } else {
            state.selectedCity = localStorage.getItem("zoopt_city_guest") || "Алматы";
            state.cart = JSON.parse(localStorage.getItem("zoopt_cart_guest")) || [];
            state.favorites = JSON.parse(localStorage.getItem("zoopt_favs_guest")) || [];
        }
        document.getElementById("citySelect").value = state.selectedCity;
    },

    saveUserScopedData() {
        if (state.currentUser) {
            const email = state.currentUser.email;
            localStorage.setItem(`zoopt_city_${email}`, state.selectedCity);
            localStorage.setItem(`zoopt_cart_${email}`, JSON.stringify(state.cart));
            localStorage.setItem(`zoopt_favs_${email}`, JSON.stringify(state.favorites));
        } else {
            localStorage.setItem("zoopt_city_guest", state.selectedCity);
            localStorage.setItem("zoopt_cart_guest", JSON.stringify(state.cart));
            localStorage.setItem("zoopt_favs_guest", JSON.stringify(state.favorites));
        }
        UI.updateBadges();
    },

    changeCity(city) {
        state.selectedCity = city;
        App.saveUserScopedData();
        UI.showToast(`Город доставки изменен на: ${city}`);
    },

    toggleFavorite(id) {
        const idx = state.favorites.indexOf(id);
        const prod = state.products.find(p => p.id === id);
        if (idx > -1) {
            state.favorites.splice(idx, 1);
            UI.showToast(`Удалено из избранного: ${prod?.name.substring(0, 20)}...`, "warning");
        } else {
            state.favorites.push(id);
            UI.showToast(`Добавлено в избранное: ${prod?.name.substring(0, 20)}...`);
        }
        App.saveUserScopedData();
        UI.renderCatalog();
        UI.renderHits();
    },

    addToCart(id, qty = 1) {
        const prod = state.products.find(p => p.id === id);
        const item = state.cart.find(c => c.productId === id);
        if (item) {
            item.quantity += qty;
        } else {
            state.cart.push({ productId: id, quantity: qty });
        }
        UI.showToast(`Товар добавлен в корзину: ${prod?.name.substring(0, 25)}...`);
        App.saveUserScopedData();
        UI.updateCartModalList();
    },

    updateCartQty(id, delta) {
        const item = state.cart.find(c => c.productId === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                state.cart = state.cart.filter(c => c.productId !== id);
                UI.showToast("Товар удален из корзины", "warning");
            }
        }
        App.saveUserScopedData();
        UI.updateCartModalList();
    },

    handleSearch() {
        state.filters.search = document.getElementById("searchInput").value.trim().toLowerCase();
        UI.showSection("catalog-page");
        UI.renderCatalog();
    },

    resetFilters() {
        state.filters = { category: "Все", brand: "Все", maxPrice: 40000, search: "" };
        document.getElementById("filterPriceRange").value = 40000;
        document.getElementById("priceRangeValue").innerText = "40000 ₸";
        document.getElementById("searchInput").value = "";
        document.querySelectorAll('input[name="filterCat"]').forEach(r => r.checked = r.value === "Все");
        document.querySelectorAll('input[name="filterBrand"]').forEach(r => r.checked = r.value === "Все");
        UI.renderCatalog();
    },

    submitOrder(e) {
        e.preventDefault();
        if (!state.currentUser) {
            UI.showToast("Ошибка сессии безопасности", "error");
            return;
        }
        if (state.cart.length === 0) {
            UI.showToast("Невозможно оформить пустой заказ", "warning");
            return;
        }

        const address = document.getElementById("orderAddress").value;
        const totals = UI.calculateCartTotals();

        const newOrder = {
            orderId: "ZOO-" + Math.floor(Math.random() * 900000 + 100000),
            date: new Date().toLocaleDateString("ru-RU"),
            finalSum: totals.final,
            address: address,
            status: "В обработке"
        };

        const users = JSON.parse(localStorage.getItem("zoopt_users")) || [];
        const uIdx = users.findIndex(u => u.email === state.currentUser.email);
        if (uIdx > -1) {
            if (!users[uIdx].orders) users[uIdx].orders = [];
            users[uIdx].orders.unshift(newOrder);
            localStorage.setItem("zoopt_users", JSON.stringify(users));
            state.currentUser.orders = users[uIdx].orders;
            localStorage.setItem("zoopt_session", JSON.stringify(state.currentUser));
        }

        UI.showToast(`Заказ ${newOrder.orderId} успешно создан!`);
        state.cart = [];
        App.saveUserScopedData();
        UI.closeCheckoutModal();
        UI.closeCartModal();
        UI.showSection("cabinet-page");
        UI.switchCabTab("orders");
    }
};

// ================= UI МОДУЛЬ РЕНДЕРИНГА И СВЯЗЕЙ =================
const UI = {
    showToast(message, type = "success") {
        const container = document.getElementById("toast-container");
        const toast = document.createElement("div");
        toast.className = `toast-card ${type === 'error' ? 'toast-error' : type === 'warning' ? 'toast-warning' : ''}`;
        
        let icon = '<i class="fa-solid fa-circle-check text-green-500 text-lg"></i>';
        if (type === 'error') icon = '<i class="fa-solid fa-circle-xmark text-red-500 text-lg"></i>';
        if (type === 'warning') icon = '<i class="fa-solid fa-triangle-exclamation text-amber-500 text-lg"></i>';

        toast.innerHTML = `${icon}<span class="text-xs font-semibold leading-tight">${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => toast.remove(), 3300);
    },

    showSection(sectionId) {
        document.querySelectorAll('.page-section').forEach(s => s.classList.add('hidden'));
        document.getElementById(sectionId).classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if(sectionId === 'cabinet-page') UI.renderCabinetData();
    },

    buildFilterPanelElements() {
        document.getElementById("filterCategories").innerHTML = UNIQUE_CATEGORIES.map((cat, i) => `
            <label class="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-green-600 cursor-pointer">
                <input type="radio" name="filterCat" value="${cat}" ${i===0?'checked':''} onchange="UI.setFilter('category', '${cat}')" class="accent-green-600">
                <span>${cat}</span>
            </label>
        `).join('');

        document.getElementById("filterBrands").innerHTML = UNIQUE_BRANDS.map((brand, i) => `
            <label class="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-green-600 cursor-pointer">
                <input type="radio" name="filterBrand" value="${brand}" ${i===0?'checked':''} onchange="UI.setFilter('brand', '${brand}')" class="accent-green-600">
                <span>${brand}</span>
            </label>
        `).join('');
    },

    setFilter(type, value) {
        state.filters[type] = value;
        UI.renderCatalog();
    },

    renderQuickCategories() {
        const items = ["Для собак", "Для кошек", "Грызуны", "Птицы", "Аквариум", "Ветаптека"];
        const icons = ["🐶", "🐱", "🐹", "🦜", "🐠", "💊"];
        document.getElementById("quickCategories").innerHTML = items.map((cat, idx) => `
            <div onclick="UI.selectQuickCategory('${cat}')" class="bg-white p-4 rounded-2xl shadow-sm border text-center hover:shadow-md hover:border-green-400 transition-all cursor-pointer transform hover:-translate-y-1">
                <div class="text-3xl mb-2">${icons[idx]}</div>
                <div class="font-bold text-xs text-gray-700">${cat}</div>
            </div>
        `).join('');
    },

    selectQuickCategory(cat) {
        UI.showSection("catalog-page");
        state.filters.category = cat;
        document.querySelectorAll('input[name="filterCat"]').forEach(r => r.checked = r.value === cat);
        UI.renderCatalog();
    },

    createProductCard(p) {
        const isFav = state.favorites.includes(p.id);
        return `
            <div class="bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden relative group">
                <div class="absolute top-3 right-3 flex flex-col space-y-2 z-10 opacity-100 transition-opacity">
                    <button onclick="App.toggleFavorite(${p.id})" class="bg-white text-gray-600 hover:text-red-500 w-8 h-8 rounded-full shadow flex items-center justify-center transition-colors">
                        <i class="${isFav ? 'fa-solid fa-heart text-red-500' : 'fa-regular fa-heart'}"></i>
                    </button>
                    <button onclick="UI.openQuickView(${p.id})" class="bg-white text-gray-600 hover:text-green-600 w-8 h-8 rounded-full shadow flex items-center justify-center transition-colors">
                        <i class="fa-solid fa-eye"></i>
                    </button>
                </div>
                <div class="p-4 bg-gray-50/50 flex items-center justify-center h-48 cursor-pointer" onclick="UI.openQuickView(${p.id})">
                    <img src="${p.img}" alt="" class="max-h-full object-contain transform group-hover:scale-105 transition-transform duration-300">
                </div>
                <div class="p-4 space-y-2 flex-grow flex flex-col justify-between">
                    <div>
                        <span class="text-[10px] bg-gray-100 font-bold px-2 py-0.5 rounded text-gray-500">${p.brand}</span>
                        <h3 class="font-semibold text-sm text-gray-800 line-clamp-2 mt-1 cursor-pointer" onclick="UI.openQuickView(${p.id})">${p.name}</h3>
                    </div>
                    <div class="space-y-2">
                        <div class="flex justify-between items-center text-xs">
                            <span class="text-amber-500 font-bold"><i class="fa-solid fa-star"></i> ${p.rating}</span>
                            <span class="font-black text-base text-green-600">${p.price.toLocaleString()} ₸</span>
                        </div>
                        <button onclick="App.addToCart(${p.id})" class="w-full bg-green-600 hover:bg-green-700 text-white text-xs font-bold py-2 rounded-xl transition-colors flex items-center justify-center gap-1">
                            <i class="fa-solid fa-cart-plus"></i> В корзину
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    renderHits() {
        const hits = state.products.filter(p => p.rating >= 4.8).slice(0, 4);
        document.getElementById("hitsContainer").innerHTML = hits.map(p => UI.createProductCard(p)).join('');
    },

    renderCatalog() {
        const grid = document.getElementById("catalogGrid");
        const emptyMessage = document.getElementById("emptyCatalogMessage");

        let filtered = state.products.filter(p => {
            const matchCat = state.filters.category === "Все" || p.category === state.filters.category;
            const matchBrand = state.filters.brand === "Все" || p.brand === state.filters.brand;
            const matchPrice = p.price <= state.filters.maxPrice;
            const matchSearch = p.name.toLowerCase().includes(state.filters.search) || p.brand.toLowerCase().includes(state.filters.search);
            return matchCat && matchBrand && matchPrice && matchSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = "";
            emptyMessage.classList.remove("hidden");
        } else {
            emptyMessage.classList.add("hidden");
            grid.innerHTML = filtered.map(p => UI.createProductCard(p)).join('');
        }
    },

    updateBadges() {
        const totalItems = state.cart.reduce((acc, cur) => acc + cur.quantity, 0);
        const cartBadge = document.getElementById("cartBadge");
        cartBadge.innerText = totalItems;
        totalItems > 0 ? cartBadge.classList.remove("hidden") : cartBadge.classList.add("hidden");

        const totalFavs = state.favorites.length;
        const favBadge = document.getElementById("favBadge");
        favBadge.innerText = totalFavs;
        totalFavs > 0 ? favBadge.classList.remove("hidden") : favBadge.classList.add("hidden");
    },

    openCartModal() {
        const modal = document.getElementById("cartModal");
        modal.classList.remove("pointer-events-none", "opacity-0");
        modal.querySelector('div').classList.remove("translate-x-10");
        UI.updateCartModalList();
    },

    closeCartModal() {
        const modal = document.getElementById("cartModal");
        modal.classList.add("pointer-events-none", "opacity-0");
        modal.querySelector('div').classList.add("translate-x-10");
    },

    calculateCartTotals() {
        let goodsSum = state.cart.reduce((acc, cur) => {
            const prod = state.products.find(p => p.id === cur.productId);
            return acc + (prod ? prod.price * cur.quantity : 0);
        }, 0);
        let deliverySum = (goodsSum >= 10000 || goodsSum === 0) ? 0 : 1000;
        return { goods: goodsSum, delivery: deliverySum, final: goodsSum + deliverySum };
    },

    updateCartModalList() {
        const list = document.getElementById("cartItemsList");
        if (state.cart.length === 0) {
            list.innerHTML = `<div class="text-center py-8 text-gray-400 text-sm">Ваша корзина пуста 😿</div>`;
            document.getElementById("cartDeliveryPrice").innerText = "0 ₸";
            document.getElementById("cartTotalPrice").innerText = "0 ₸";
            return;
        }

        list.innerHTML = state.cart.map(item => {
            const p = state.products.find(prod => prod.id === item.productId);
            if (!p) return '';
            return `
                <div class="flex items-center justify-between border-b pb-3 gap-2">
                    <img src="${p.img}" alt="" class="w-12 h-12 object-contain bg-gray-50 rounded-lg p-1">
                    <div class="flex-1 min-w-0">
                        <h4 class="text-xs font-bold text-gray-800 truncate">${p.name}</h4>
                        <span class="text-xs font-black text-green-600">${p.price.toLocaleString()} ₸</span>
                    </div>
                    <div class="flex items-center space-x-2 bg-gray-100 rounded-lg px-2 py-1">
                        <button onclick="App.updateCartQty(${p.id}, -1)" class="text-gray-500 hover:text-black text-xs font-bold">-</button>
                        <span class="text-xs font-bold w-4 text-center">${item.quantity}</span>
                        <button onclick="App.updateCartQty(${p.id}, 1)" class="text-gray-500 hover:text-black text-xs font-bold">+</button>
                    </div>
                </div>
            `;
        }).join('');

        const totals = UI.calculateCartTotals();
        document.getElementById("cartDeliveryPrice").innerText = totals.delivery === 0 ? "Бесплатно" : `${totals.delivery} ₸`;
        document.getElementById("cartTotalPrice").innerText = `${totals.final.toLocaleString()} ₸`;
    },

    openQuickView(id) {
        const p = state.products.find(prod => prod.id === id);
        if (!p) return;

        document.getElementById("qvImage").src = p.img;
        document.getElementById("qvCategory").innerText = p.category;
        document.getElementById("qvTitle").innerText = p.name;
        document.getElementById("qvBrand").innerText = "Бренд: " + p.brand;
        document.getElementById("qvRating").innerText = p.rating;
        document.getElementById("qvPrice").innerText = `${p.price.toLocaleString()} ₸`;

        document.getElementById("qvAddToCartBtn").onclick = () => {
            App.addToCart(p.id);
            UI.closeQuickView();
        };

        const modal = document.getElementById("quickViewModal");
        modal.classList.remove("pointer-events-none", "opacity-0");
        modal.querySelector('div').classList.remove("scale-95");
    },

    closeQuickView() {
        const modal = document.getElementById("quickViewModal");
        modal.classList.add("pointer-events-none", "opacity-0");
        modal.querySelector('div').classList.add("scale-95");
    },

    openFavorites() {
        UI.showSection("catalog-page");
        App.resetFilters();
        const grid = document.getElementById("catalogGrid");
        const emptyMessage = document.getElementById("emptyCatalogMessage");

        let filtered = state.products.filter(p => state.favorites.includes(p.id));
        if (filtered.length === 0) {
            grid.innerHTML = "";
            emptyMessage.innerHTML = `<i class="fa-solid fa-heart-crack text-4xl mb-3 block text-gray-300"></i> Избранных товаров пока нет.`;
            emptyMessage.classList.remove("hidden");
        } else {
            emptyMessage.classList.add("hidden");
            grid.innerHTML = filtered.map(p => UI.createProductCard(p)).join('');
        }
    },

    openCheckoutModal() {
        if (!state.currentUser) {
            UI.closeCartModal();
            UI.showToast("Для оформления заказа необходимо авторизоваться!", "warning");
            Auth.openAuthModal();
            return;
        }

        const totals = UI.calculateCartTotals();
        document.getElementById("checkoutGoodsPrice").innerText = `${totals.goods.toLocaleString()} ₸`;
        document.getElementById("checkoutDeliveryPrice").innerText = totals.delivery === 0 ? "Бесплатно" : `${totals.delivery} ₸`;
        document.getElementById("checkoutFinalPrice").innerText = `${totals.final.toLocaleString()} ₸`;

        const modal = document.getElementById("checkoutModal");
        modal.classList.remove("pointer-events-none", "opacity-0");
        modal.querySelector('div').classList.remove("scale-95");
    },

    closeCheckoutModal() {
        const modal = document.getElementById("checkoutModal");
        modal.classList.add("pointer-events-none", "opacity-0");
        modal.querySelector('div').classList.add("scale-95");
    },

    renderCabinetData() {
        if(!state.currentUser) return;
        document.getElementById("cabWelcomeName").innerText = state.currentUser.name;
        document.getElementById("cabName").innerText = state.currentUser.name;
        document.getElementById("cabEmail").innerText = state.currentUser.email;
        document.getElementById("cabPhone").innerText = state.currentUser.phone;

        const list = document.getElementById("ordersList");
        const orders = state.currentUser.orders || [];

        if (orders.length === 0) {
            list.innerHTML = `<p class="text-sm text-gray-400 text-center py-6">История покупок пуста.</p>`;
        } else {
            list.innerHTML = orders.map(o => `
                <div class="bg-gray-50 border p-4 rounded-2xl text-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div><span class="font-bold text-gray-800">${o.orderId}</span><span class="text-xs text-gray-400 block">Дата: ${o.date}</span></div>
                    <div class="text-right"><span class="font-black text-green-600 block">${o.finalSum.toLocaleString()} ₸</span></div>
                </div>
            `).join('');
        }
    },

    switchCabTab(tab) {
        document.getElementById("cabTab-profile").classList.add("hidden");
        document.getElementById("cabTab-orders").classList.add("hidden");
        document.getElementById("tabBtn-profile").className = "pb-2 text-gray-500";
        document.getElementById("tabBtn-orders").className = "pb-2 text-gray-500";
        document.getElementById(`cabTab-${tab}`).classList.remove("hidden");
        document.getElementById(`tabBtn-${tab}`).className = "pb-2 active-tab";
    }
};

// ================= МОДУЛЬ АВТОРИЗАЦИИ И РЕГИСТРАЦИИ =================
const Auth = {
    openAuthModal() {
        if (state.currentUser) { UI.showSection("cabinet-page"); return; }
        const modal = document.getElementById("authModal");
        modal.classList.remove("pointer-events-none", "opacity-0");
        modal.querySelector('div').classList.remove("scale-95");
        Auth.switchTab('login');
    },

    closeAuthModal() {
        const modal = document.getElementById("authModal");
        modal.classList.add("pointer-events-none", "opacity-0");
        modal.querySelector('div').classList.add("scale-95");
    },

    switchTab(tab) {
        if (tab === 'login') {
            document.getElementById("loginForm").classList.remove("hidden");
            document.getElementById("registerForm").classList.add("hidden");
            document.getElementById("authTabLogin").className = "pb-2 text-green-600 border-b-2 border-green-600 cursor-pointer";
            document.getElementById("authTabRegister").className = "pb-2 text-gray-400 cursor-pointer";
        } else {
            document.getElementById("loginForm").classList.add("hidden");
            document.getElementById("registerForm").classList.remove("hidden");
            document.getElementById("authTabRegister").className = "pb-2 text-orange-500 border-b-2 border-orange-500 cursor-pointer";
            document.getElementById("authTabLogin").className = "pb-2 text-gray-400 cursor-pointer";
        }
    },

    updateHeaderAuthBtn() {
        const text = document.getElementById("authBtnText");
        const icon = document.querySelector("#authBtn i");
        if (state.currentUser) {
            text.innerText = "Кабинет";
            text.className = "text-xs mt-1 text-green-600 font-bold";
            if (icon) icon.className = "fa-solid fa-user-check text-xl text-green-600";
        } else {
            text.innerText = "Войти";
            text.className = "text-xs mt-1 text-gray-600";
            if (icon) icon.className = "fa-solid fa-user text-xl text-gray-600";
        }
    },

    handleRegister(e) {
        e.preventDefault();
        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const phone = document.getElementById("regPhone").value.trim();
        const password = document.getElementById("regPassword").value;
        const confirm = document.getElementById("regPasswordConfirm").value;

        if (!email.endsWith("@gmail.com")) {
            UI.showToast("Регистрация разрешена только для адресов @gmail.com", "error");
            return;
        }
        if (password.length < 6) {
            UI.showToast("Минимальная длина пароля — 6 символов", "error");
            return;
        }
        if (password !== confirm) {
            UI.showToast("Введенные пароли не совпадают", "error");
            return;
        }

        const users = JSON.parse(localStorage.getItem("zoopt_users")) || [];
        if (users.some(u => u.email === email)) {
            UI.showToast("Пользователь с таким Email уже существует!", "warning");
            return;
        }

        users.push({ name, email, phone, password, orders: [] });
        localStorage.setItem("zoopt_users", JSON.stringify(users));

        UI.showToast("Регистрация успешна! Теперь войдите.");
        Auth.switchTab('login');
        document.getElementById("loginEmail").value = email;
        document.getElementById("loginPassword").value = "";
    },

    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const users = JSON.parse(localStorage.getItem("zoopt_users")) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            UI.showToast("Неверный email или пароль", "error");
            return;
        }

        // 1. Склеиваем гостевую корзину с корзиной аккаунта
        const guestCart = JSON.parse(localStorage.getItem("zoopt_cart_guest")) || [];
        let userCart = JSON.parse(localStorage.getItem(`zoopt_cart_${email}`)) || [];

        guestCart.forEach(guestItem => {
            const existingItem = userCart.find(uItem => uItem.productId === guestItem.productId);
            if (existingItem) {
                existingItem.quantity += guestItem.quantity;
            } else {
                userCart.push({ productId: guestItem.productId, quantity: guestItem.quantity });
            }
        });

        // Сохраняем в LocalStorage для этого юзера и удаляем гостевую
        localStorage.setItem(`zoopt_cart_${email}`, JSON.stringify(userCart));
        localStorage.removeItem("zoopt_cart_guest");

        // Склеиваем Избранное (лайки)
        const guestFavs = JSON.parse(localStorage.getItem("zoopt_favs_guest")) || [];
        let userFavs = JSON.parse(localStorage.getItem(`zoopt_favs_${email}`)) || [];
        const combinedFavs = Array.from(new Set([...userFavs, ...guestFavs]));
        localStorage.setItem(`zoopt_favs_${email}`, JSON.stringify(combinedFavs));
        localStorage.removeItem("zoopt_favs_guest");

        // 2. Устанавливаем активную сессию в оперативную память
        state.currentUser = user;
        localStorage.setItem("zoopt_session", JSON.stringify(user));
        
        // 3. СИНХРОНИЗАЦИЯ ИНТЕРФЕЙСА (загружаем данные юзера в оперативную память state)
        App.loadUserScopedData(); 

        // КРИТИЧЕСКИЙ ШАГ: Принудительно перерисовываем все элементы на экране прямо сейчас
        Auth.updateHeaderAuthBtn();
        UI.updateBadges();          // Мгновенно обновляет цифры над корзиной и лайками
        UI.updateCartModalList();    // Обновляет список товаров в выезжающей корзине
        UI.renderCatalog();          // Перерисовывает лайки на карточках каталога
        UI.renderHits();             // Перерисовывает лайки в блоке "Хиты"
        
        // 4. Закрываем модалку и переключаем экран без перезагрузки
        Auth.closeAuthModal();
        UI.showSection("cabinet-page");
        UI.showToast(`С возвращением, ${user.name}! Данные обновлены.`);

        // Очищаем инпуты формы входа
        document.getElementById("loginEmail").value = "";
        document.getElementById("loginPassword").value = "";
    },

    logout() {
        // 1. Находим email текущего пользователя, чтобы очистить его данные перед выходом
        const email = state.currentUser?.email;

        if (email) {
            localStorage.removeItem(`zoopt_cart_${email}`);
            localStorage.removeItem(`zoopt_favs_${email}`);
        }

        // Чистим гостевые данные и сессию из хранилища браузера
        localStorage.removeItem("zoopt_cart_guest");
        localStorage.removeItem("zoopt_favs_guest");
        localStorage.removeItem("zoopt_session");

        // 2. Сбрасываем оперативную память приложения (state) в дефолтное состояние
        state.currentUser = null;
        state.cart = [];
        state.favorites = [];
        state.selectedCity = "Алматы";

        // 3. МГНОВЕННОЕ ОБНОВЛЕНИЕ ЭКРАНА (без перезагрузки)
        Auth.updateHeaderAuthBtn();
        UI.updateBadges();          // Мгновенно ставит цифру 0 на иконках в шапке
        UI.updateCartModalList();    // Очищает внутренности выезжающего окна корзины
        UI.renderCatalog();          // Убирает красные сердечки с карточек
        UI.renderHits();             // Убирает красные сердечки в хитах продаж

        // 4. Плавный переход на главную страницу
        UI.showSection("main-page");
        UI.showToast("Вы вышли из системы. Корзина очищена.", "warning");
    }
};

document.addEventListener("DOMContentLoaded", App.init);