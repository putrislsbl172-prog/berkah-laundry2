
// =====================================
// DATA TOKO LAUNDRY
// =====================================



const stores = [
    {
        id: "kiloan",
        name: "Cuci Kiloan",
        rating: 4.8,
        reviews: 340,
        distance: 0,
        pricePerKg: 6000,
        satuanPrice: 6000,
        pickupFee: 5000,
        eta: "24 jam",
        status: "Buka",
        categories: ["kiloan"],
        servicesText: "Cuci, kering, dan lipat pakaian sehari-hari",
        tag: "Paling Hemat",
        image: "picture/cuci-kering.jpeg"
    },
    {
        id: "setrika",
        name: "Jasa Setrika",
        rating: 4.8,
        reviews: 340,
        distance: 0,
        pricePerKg: 5000,
        satuanPrice: 5000,
        pickupFee: 5000,
        eta: "24 jam",
        status: "Buka",
        categories: ["satuan"],
        servicesText: "Pakaian disetrika rapi dan siap digunakan",
        tag: "Pakaian Rapi",
        image: "picture/jasa-setrika.jpeg"
    },
    {
        id: "sepatu",
        name: "Cuci Sepatu",
        rating: 4.8,
        reviews: 340,
        distance: 0,
        pricePerKg: 25000,
        satuanPrice: 25000,
        pickupFee: 5000,
        eta: "2 hari",
        status: "Buka",
        categories: ["sepatu"],
        servicesText: "Perawatan dan pembersihan sepatu",
        tag: "Perawatan Sepatu",
        image: "picture/cuci-sepatu.jpeg"
    },
    {
        id: "selimut",
        name: "Cuci Selimut",
        rating: 4.8,
        reviews: 340,
        distance: 0,
        pricePerKg: 15000,
        satuanPrice: 15000,
        pickupFee: 5000,
        eta: "2 hari",
        status: "Buka",
        categories: ["satuan"],
        servicesText: "Pembersihan selimut agar bersih dan segar",
        tag: "Bersih dan Segar",
        image: "picture/cuci-selimut.jpeg"
    },
    {
        id: "boneka",
        name: "Cuci Boneka",
        rating: 4.8,
        reviews: 340,
        distance: 0,
        pricePerKg: 15000,
        satuanPrice: 15000,
        pickupFee: 5000,
        eta: "2 hari",
        status: "Buka",
        categories: ["satuan"],
        servicesText: "Pembersihan boneka dengan perawatan khusus",
        tag: "Perawatan Khusus",
        image: "picture/cuci-boneka.jpeg"
    }
];


// =====================================
// VARIABEL
// =====================================

let activeCategory = "all";
let searchQuery = "";
let sortBy = "rekomendasi";


// =====================================
// FORMAT RUPIAH
// =====================================

function formatRupiah(number) {
    return "Rp " + number.toLocaleString("id-ID");
}


// =====================================
// MENAMPILKAN TOKO
// =====================================

function renderStores() {
    const storeGrid = document.getElementById("storeGrid");

    if (!storeGrid) return;

    let filteredStores = stores.filter(function(store) {
        const matchCategory =
            activeCategory === "all" ||
            store.categories.includes(activeCategory);

        const search = searchQuery.toLowerCase();

        const matchSearch =
            store.name.toLowerCase().includes(search) ||
            store.servicesText.toLowerCase().includes(search) ||
            store.categories.some(function(category) {
                return category.includes(search);
            });

        return matchCategory && matchSearch;
    });

    if (sortBy === "terdekat") {
        filteredStores.sort((a, b) => a.distance - b.distance);
    }

    if (sortBy === "rating") {
        filteredStores.sort((a, b) => b.rating - a.rating);
    }

    if (sortBy === "harga") {
        filteredStores.sort((a, b) => a.pricePerKg - b.pricePerKg);
    }

    storeGrid.innerHTML = "";

    if (filteredStores.length === 0) {
        storeGrid.innerHTML = `
            <p class="no-result">
                Toko laundry tidak ditemukan.
            </p>
        `;
        return;
    }

    filteredStores.forEach(function(store) {
        const isOpen = store.status === "Buka";

        const card = document.createElement("div");
        card.className = "store-card";

        card.innerHTML = `
            <div class="store-cover">
                <img
                    src="${store.image}"
                    alt="${store.name}"
                    class="store-image"
                    onerror="this.style.display='none'"
                >

                <span class="store-badge-tag">${store.tag}</span>

                <span class="status-badge ${isOpen ? "status-buka" : "status-tutup"}">
                    ${store.status}
                </span>
            </div>

            <div class="store-body">
                <h3>${store.name}</h3>

                <p class="store-services-text">
                    ${store.servicesText}
                </p>

                <div class="store-meta-row">
                    <span>★ ${store.rating} (${store.reviews})</span>
                    <span>${store.distance} km • ${store.eta}</span>
                </div>

                <div class="store-footer-row">
                    <span class="store-price">
                        ${formatRupiah(store.pricePerKg)}/kg
                    </span>

                    <button
                        type="button"
                        class="btn-card-order"
                        data-store="${store.id}"
                    >
                         + Tambah ke Keranjang
                    </button>
                </div>
            </div>
        `;

        storeGrid.appendChild(card);
    });

    document.querySelectorAll(".btn-card-order").forEach(function(button) {
        button.addEventListener("click", function(event) {
            event.stopPropagation();

            const selectedService = stores.find(function(store) {
                return store.id === button.dataset.store;
            });

            addToCart(selectedService);
        });
    });
}

// =====================================
// KERANJANG BELANJA
// =====================================


let cart = [];

function updateCartCount() {
    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        const totalItems = cart.reduce(function(total, item) {
            return total + item.quantity;
        }, 0);

        cartCount.textContent = totalItems;
    }
}

function addToCart(service) {
    if (!service) return;

    const existingItem = cart.find(function(item) {
        return item.id === service.id;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: service.id,
            name: service.name,
            price: service.pricePerKg,
            quantity: 1
        });
    }

    updateCartCount();
    renderCart();

    alert(service.name + " berhasil ditambahkan ke keranjang!");
}


// =====================================
// DETAIL LAYANAN
// =====================================

function showStoreDetail(store) {
    const modal = document.getElementById("infoModal");
    const title = document.getElementById("modalTitle");
    const body = document.getElementById("modalBody");

    if (!modal || !title || !body) return;

    title.textContent = store.name;

    body.innerHTML = `
        <p><strong>Status:</strong> ${store.status}</p>
        <p><strong>Estimasi:</strong> ${store.eta}</p>
        <p><strong>Harga:</strong> ${formatRupiah(store.pricePerKg)}</p>
        <p><strong>Layanan:</strong> ${store.servicesText}</p>
        <p><strong>Biaya antar jemput:</strong> ${formatRupiah(store.pickupFee)}</p>
    `;

    modal.classList.add("show");
}


// =====================================
// PENCARIAN
// =====================================

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", function() {
        searchQuery = this.value.trim();
        renderStores();
    });
}


// =====================================
// FILTER KATEGORI
// =====================================

document.querySelectorAll(".category-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        document.querySelectorAll(".category-btn").forEach(function(btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");
        activeCategory = this.dataset.category;

        renderStores();
    });
});


// =====================================
// PENGURUTAN
// =====================================

const sortSelect = document.getElementById("sortSelect");

if (sortSelect) {
    sortSelect.addEventListener("change", function() {
        sortBy = this.value;
        renderStores();
    });
}


// =====================================
// MODAL
// =====================================

const infoModal = document.getElementById("infoModal");
const closeModal = document.getElementById("closeModal");

if (closeModal) {
    closeModal.addEventListener("click", function() {
        infoModal.classList.remove("show");
    });
}

if (infoModal) {
    infoModal.addEventListener("click", function(event) {
        if (event.target === infoModal) {
            infoModal.classList.remove("show");
        }
    });
}


// =====================================
// MASUK DAN DAFTAR
// =====================================

const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");

function showAccountInfo(type) {
    const modal = document.getElementById("infoModal");
    const title = document.getElementById("modalTitle");
    const body = document.getElementById("modalBody");

    if (!modal || !title || !body) return;

    title.textContent = type + " Akun";

    body.innerHTML = `
        <p>Fitur ${type.toLowerCase()} akun sedang dalam tahap pengembangan.</p>
        <p>Versi ini belum menggunakan database atau sistem akun asli.</p>
    `;

    modal.classList.add("show");
}

if (loginBtn) {
    loginBtn.addEventListener("click", function() {
        showAccountInfo("Masuk");
    });
}

if (registerBtn) {
    registerBtn.addEventListener("click", function() {
        showAccountInfo("Daftar");
    });
}


// =====================================
// MENAMPILKAN ISI KERANJANG
// =====================================

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Keranjang kamu masih kosong.</p>";
        cartTotal.textContent = "Rp 0";
        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map(function(item) {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        return `
            <div class="cart-item">
                <div>
                    <h3>${item.name}</h3>
                    <p>${formatRupiah(item.price)} x ${item.quantity}</p>
                    <strong>${formatRupiah(subtotal)}</strong>
                </div>

                <div class="cart-actions">
                    <button onclick="changeQuantity('${item.id}', -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity('${item.id}', 1)">+</button>
                    <button onclick="removeFromCart('${item.id}')">Hapus</button>
                </div>
            </div>
        `;
    }).join("");

    cartTotal.textContent = formatRupiah(total);
}


// =====================================
// UBAH JUMLAH LAYANAN
// =====================================

function changeQuantity(id, change) {
    const item = cart.find(function(item) {
        return item.id === id;
    });

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    updateCartCount();
    renderCart();
}


// =====================================
// HAPUS LAYANAN
// =====================================

function removeFromCart(id) {
    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    updateCartCount();
    renderCart();
}

// =====================================
// TOMBOL MENUJU KERANJANG
// =====================================

const cartButton = document.getElementById("cartBtn");

if (cartButton) {
    cartButton.addEventListener("click", function() {
        document.getElementById("keranjang").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// =====================================
// TAMPILAN AWAL
// =====================================

renderStores();
updateCartCount();
// =====================================
// TOMBOL LANJUT CHECKOUT
// =====================================

const checkoutBtn = document.getElementById("checkoutBtn");

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function() {
        if (cart.length === 0) {
            alert("Keranjang kamu masih kosong!");
            return;
        }

        document.getElementById("checkout").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// =====================================
// PROSES BUAT PESANAN
// =====================================

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Keranjang kamu masih kosong!");
            return;
        }

        const customerName = document.getElementById("customerName").value;
        const customerPhone = document.getElementById("customerPhone").value;
        const customerAddress = document.getElementById("customerAddress").value;
        const pickupMethod = document.getElementById("pickupMethod").value;
        const customerNotes = document.getElementById("customerNotes").value;

        const orderNumber = "BRK" + Date.now().toString().slice(-6);

        let orderDetails = cart.map(function(item) {
            return item.name + " x " + item.quantity;
        }).join("\n");

        const orderTotal = cart.reduce(function(total, item) {
            return total + (item.price * item.quantity);
        }, 0);

const newOrder = {
    orderNumber: orderNumber,
    customerName: customerName,
    customerPhone: customerPhone,
    customerAddress: customerAddress,
    pickupMethod: pickupMethod,
    customerNotes: customerNotes,
    items: cart.map(function(item) {
        return {
            name: item.name,
            quantity: item.quantity,
            price: item.price
        };
    }),
    total: orderTotal,
    status: "Pesanan Diterima",
    date: new Date().toLocaleString("id-ID")
};

let orderHistory = JSON.parse(
    localStorage.getItem("berkahOrders") || "[]"
);

orderHistory.unshift(newOrder);

localStorage.setItem(
    "berkahOrders",
    JSON.stringify(orderHistory)
);


        alert(
            "PESANAN BERHASIL DIBUAT!\n\n" +
            "Nomor Pesanan: " + orderNumber + "\n" +
            "Nama: " + customerName + "\n" +
            "No. HP: " + customerPhone + "\n" +
            "Alamat: " + customerAddress + "\n" +
            "Metode: " + pickupMethod + "\n\n" +
            "Pesanan:\n" + orderDetails + "\n\n" +
            "Total: " + formatRupiah(orderTotal) +
            "\nCatatan: " + (customerNotes || "-")
        );

        cart = [];
        updateCartCount();
        renderCart();
        checkoutForm.reset();
        renderOrderHistory();
    });
}


// =====================================
// MENAMPILKAN RIWAYAT PESANAN
// =====================================

function renderOrderHistory() {
    const historyContainer = document.getElementById("orderHistory");

    if (!historyContainer) return;

    const orders = JSON.parse(
        localStorage.getItem("berkahOrders") || "[]"
    );

    if (orders.length === 0) {
        historyContainer.innerHTML = `
            <div class="empty-history">
                <span>🧺</span>
                <h3>Belum Ada Pesanan</h3>
                <p>Pesanan yang kamu buat akan muncul di sini.</p>
            </div>
        `;
        return;
    }

    historyContainer.innerHTML = orders.map(function(order) {
        const itemsHTML = order.items.map(function(item) {
            return `
                <p>${item.name} x ${item.quantity}</p>
            `;
        }).join("");

        return `
            <div class="order-card">
                <div class="order-card-header">
                    <div>
                        <span class="order-label">Nomor Pesanan</span>
                        <h3>${order.orderNumber}</h3>
                    </div>
                        <span class="order-status">${order.status}</span>

                        <select class="status-select" onchange="updateOrderStatus('${order.orderNumber}', this.value)">
                            <option value="Pesanan Diterima" ${order.status === "Pesanan Diterima" ? "selected" : ""}>Pesanan Diterima</option>
                            <option value="Antrean" ${order.status === "Antrean" ? "selected" : ""}>Antrean</option>
                            <option value="Sedang Dicuci" ${order.status === "Sedang Dicuci" ? "selected" : ""}>Sedang Dicuci</option>
                            <option value="Sedang Disetrika" ${order.status === "Sedang Disetrika" ? "selected" : ""}>Sedang Disetrika</option>
                            <option value="Siap Diambil/Dikirim" ${order.status === "Siap Diambil/Dikirim" ? "selected" : ""}>Siap Diambil/Dikirim</option>
                        </select>
                </div>

                <p class="order-date">${order.date}</p>

                <div class="order-info">
                    <p><strong>Nama:</strong> ${order.customerName}</p>
                    <p><strong>Metode:</strong> ${order.pickupMethod}</p>
                    <p><strong>Alamat:</strong> ${order.customerAddress}</p>
                </div>

                <div class="order-items">
                    <strong>Detail Layanan:</strong>
                    ${itemsHTML}
                </div>

                <div class="order-card-total">
                    Total Pesanan:
                    <strong>${formatRupiah(order.total)}</strong>
                </div>
            </div>
        `;
    }).join("");
}

// Tampilkan riwayat saat halaman dibuka
renderOrderHistory();
// TOMBOL MENUJU RIWAYAT PESANAN

const historyBtn = document.getElementById("historyBtn");

if (historyBtn) {
    historyBtn.addEventListener("click", function() {
        document.getElementById("riwayat").scrollIntoView({
            behavior: "smooth"
        });
    });
}
// MENGUBAH STATUS PESANAN
function updateOrderStatus(orderNumber, newStatus) {
    let orders = JSON.parse(
        localStorage.getItem("berkahOrders") || "[]"
    );

    const orderIndex = orders.findIndex(function(order) {
        return order.orderNumber === orderNumber;
    });

    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;

        localStorage.setItem(
            "berkahOrders",
            JSON.stringify(orders)
        );

        rrenderOrderHistory();
        renderAdminDashboard();

        alert("Status pesanan berhasil diperbarui!");
    }
}
// =====================================
// DASHBOARD ADMIN BERKAH LAUNDRY
// =====================================

function renderAdminDashboard() {
    const orders = JSON.parse(
        localStorage.getItem("berkahOrders") || "[]"
    );

    const totalOrders = document.getElementById("totalOrders");
    const processingOrders = document.getElementById("processingOrders");
    const readyOrders = document.getElementById("readyOrders");

    const adminOrders = document.getElementById("adminOrders");

    if (!totalOrders || !processingOrders || !readyOrders || !adminOrders) {
        return;
    }

    totalOrders.textContent = orders.length;

    processingOrders.textContent = orders.filter(function(order) {
        return [
            "Antrean",
            "Sedang Dicuci",
            "Sedang Disetrika"
        ].includes(order.status);
    }).length;

    readyOrders.textContent = orders.filter(function(order) {
        return order.status === "Siap Diambil/Dikirim";
    }).length;

    if (orders.length === 0) {
        adminOrders.innerHTML = "<p>Belum ada pesanan masuk.</p>";
        return;
    }

    adminOrders.innerHTML = orders.map(function(order) {
        return `
            <div class="admin-order-item">
                <strong>${order.orderNumber}</strong>
                <p>Nama: ${order.customerName}</p>
                <p>Total: ${formatRupiah(order.total)}</p>
                <p>Status: ${order.status}</p>
            </div>
        `;
    }).join("");
}

// Tampilkan data dashboard
renderAdminDashboard();