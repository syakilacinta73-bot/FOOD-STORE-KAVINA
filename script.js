
// =================================
// KAVINA FOOD STORE
// =================================

// DATA PRODUK AWAL
const defaultProducts = [
    {id:1, name:"Nasi Goreng", price:15000, image:"🍛", category:"Makanan"},
    {id:2, name:"Mie Goreng", price:12000, image:"🍜", category:"Makanan"},
    {id:3, name:"Ayam Geprek", price:18000, image:"🍗", category:"Makanan"},
    {id:4, name:"Burger", price:20000, image:"🍔", category:"Makanan"},
    {id:5, name:"Pizza", price:35000, image:"🍕", category:"Makanan"},
    {id:6, name:"Kentang Goreng", price:12000, image:"🍟", category:"Makanan"},
    {id:7, name:"Sate Ayam", price:20000, image:"🍢", category:"Makanan"},
    {id:8, name:"Bakso", price:15000, image:"🍲", category:"Makanan"},
    {id:9, name:"Seblak", price:15000, image:"🥘", category:"Makanan"},
    {id:10, name:"Sushi", price:28000, image:"🍣", category:"Makanan"},
    {id:11, name:"Es Teh", price:5000, image:"🧋", category:"Minuman"},
    {id:12, name:"Jus Alpukat", price:12000, image:"🥑", category:"Minuman"},
    {id:13, name:"Jus Mangga", price:10000, image:"🥭", category:"Minuman"},
    {id:14, name:"Kopi Susu", price:12000, image:"☕", category:"Minuman"},
    {id:15, name:"Es Jeruk", price:7000, image:"🍊", category:"Minuman"},
    {id:16, name:"Milkshake", price:15000, image:"🥤", category:"Minuman"},
    {id:17, name:"Air Mineral", price:4000, image:"💧", category:"Minuman"},
    {id:18, name:"Cokelat Dingin", price:12000, image:"🍫", category:"Minuman"}
];

// PENYIMPANAN DATA
function loadData(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        return fallback;
    }
}

let products = loadData("kavinaProducts", defaultProducts);
let users = loadData("kavinaUsers", []);
let cart = loadData("kavinaCart", []);
let currentUser = null;
let currentFilter = "Semua";

function saveData() {
    localStorage.setItem("kavinaProducts", JSON.stringify(products));
    localStorage.setItem("kavinaUsers", JSON.stringify(users));
    localStorage.setItem("kavinaCart", JSON.stringify(cart));
}

// FORMAT RUPIAH
function rupiah(number) {
    return "Rp" + Number(number).toLocaleString("id-ID");
}

// PINDAH HALAMAN
function showLogin() {
    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("mainPage").classList.add("hidden");
}

function showRegister() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.remove("hidden");
}

function showMain() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("mainPage").classList.remove("hidden");

    const adminPanel = document.getElementById("adminPanel");

    if (currentUser.role === "admin") {
        adminPanel.classList.remove("hidden");
    } else {
        adminPanel.classList.add("hidden");
    }

    showProducts();
    updateCartCount();
}

// LOGIN
function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;
    const message = document.getElementById("loginMessage");

    if (!username || !password) {
        message.textContent = "Username dan password wajib diisi!";
        return;
    }

    // LOGIN ADMIN
    if (role === "admin") {
        if (username === "admin" && password === "admin123") {
            currentUser = {
                username: "admin",
                role: "admin"
            };

            cart = [];
            saveData();
            showMain();
        } else {
            message.textContent = "Login admin salah!";
        }
        return;
    }

    // LOGIN PELANGGAN
    const user = users.find(function(item) {
        return item.username === username &&
               item.password === password;
    });

    if (user) {
        currentUser = {
            username: user.username,
            role: "customer"
        };

        cart = [];
        saveData();
        showMain();
    } else {
        message.textContent = "Akun tidak ditemukan! Silakan daftar.";
    }
}

// DAFTAR PELANGGAN
function register() {
    const username = document.getElementById("regUsername").value.trim();
    const password = document.getElementById("regPassword").value;
    const message = document.getElementById("registerMessage");

    if (!username || !password) {
        message.textContent = "Semua data wajib diisi!";
        return;
    }

    if (username.toLowerCase() === "admin") {
        message.textContent = "Username tidak boleh admin!";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Password minimal 6 karakter!";
        return;
    }

    const exists = users.some(function(user) {
        return user.username.toLowerCase() === username.toLowerCase();
    });

    if (exists) {
        message.textContent = "Username sudah digunakan!";
        return;
    }

    users.push({
        username: username,
        password: password
    });

    saveData();

    message.textContent = "Pendaftaran berhasil! Silakan login.";

    document.getElementById("regUsername").value = "";
    document.getElementById("regPassword").value = "";
}

// LOGOUT
function logout() {
    currentUser = null;
    cart = [];
    saveData();

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("loginMessage").textContent = "";

    showLogin();
}

// MENAMPILKAN PRODUK
function showProducts() {
    document.getElementById("cartSection").classList.add("hidden");
    currentFilter = currentFilter || "Semua";

    const list = document.getElementById("productList");
    list.innerHTML = "";

    const filtered = products.filter(function(product) {
        return currentFilter === "Semua" ||
               product.category === currentFilter;
    });

    if (filtered.length === 0) {
        list.innerHTML = "<p>Belum ada produk.</p>";
        return;
    }

    filtered.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("div");
        image.className = "product-image";
        image.textContent = product.image;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = product.category;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = rupiah(product.price);

        card.append(image, name, category, price);

        const addButton = document.createElement("button");
        addButton.textContent = "Tambah ke Keranjang";
        addButton.addEventListener("click", function() {
            addToCart(product.id);
        });
        card.appendChild(addButton);

        if (currentUser && currentUser.role === "admin") {
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Hapus Produk";
            deleteButton.className = "secondary";

            deleteButton.addEventListener("click", function() {
                deleteProduct(product.id);
            });

            card.appendChild(deleteButton);
        }

        list.appendChild(card);
    });
}

// FILTER PRODUK
function filterProducts(category) {
    currentFilter = category;
    showProducts();
}

// TAMBAH PRODUK (ADMIN)
function addProduct() {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Hanya admin yang boleh menambah produk!");
        return;
    }

    const name = document.getElementById("productName").value.trim();
    const price = Number(document.getElementById("productPrice").value);
    const image = document.getElementById("productImage").value.trim();
    const category = document.getElementById("productCategory").value;

    if (!name || !image || !Number.isFinite(price) || price <= 0) {
        alert("Isi nama, harga, dan emoji produk dengan benar!");
        return;
    }

    products.push({
        id: Date.now(),
        name: name,
        price: price,
        image: image,
        category: category
    });

    saveData();

    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productImage").value = "";

    alert("Produk berhasil ditambahkan!");

    currentFilter = "Semua";
    showProducts();
}

// HAPUS PRODUK
function deleteProduct(id) {
    if (!currentUser || currentUser.role !== "admin") return;

    if (confirm("Yakin ingin menghapus produk ini?")) {
        products = products.filter(function(product) {
            return product.id !== id;
        });

        cart = cart.filter(function(item) {
            return item.id !== id;
        });

        saveData();
        showProducts();
        updateCartCount();
    }
}

// TAMBAH KE KERANJANG
function addToCart(id) {
    const product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) return;

    const item = cart.find(function(item) {
        return item.id === id;
    });

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    saveData();
    updateCartCount();

    alert(product.name + " berhasil masuk keranjang!");
}

// JUMLAH KERANJANG
function updateCartCount() {
    const count = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    document.getElementById("cartCount").textContent = count;
}

// TAMPILKAN KERANJANG
function showCart() {
    document.getElementById("cartSection").classList.remove("hidden");
    document.getElementById("productList").innerHTML = "";

    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.textContent = "Keranjang belanja masih kosong.";
    }

    cart.forEach(function(item) {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const row = document.createElement("div");
        row.className = "cart-item";

        const info = document.createElement("span");
        info.textContent = item.name + " - " + rupiah(item.price);

        const quantity = document.createElement("span");
        quantity.textContent = "Jumlah: " + item.quantity;

        const subtotalText = document.createElement("strong");
        subtotalText.textContent = rupiah(subtotal);

        const minus = document.createElement("button");
        minus.textContent = "-";
        minus.onclick = function() {
            changeQuantity(item.id, -1);
        };

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.onclick = function() {
            changeQuantity(item.id, 1);
        };

        const remove = document.createElement("button");
        remove.textContent = "Hapus";
        remove.className = "secondary";
        remove.onclick = function() {
            removeFromCart(item.id);
        };

        row.append(info, quantity, subtotalText, minus, plus, remove);
        cartItems.appendChild(row);
    });

    document.getElementById("totalPrice").textContent =
        "Total: " + rupiah(total);
}

// UBAH JUMLAH
function changeQuantity(id, amount) {
    const item = cart.find(function(product) {
        return product.id === id;
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(function(product) {
            return product.id !== id;
        });
    }

    saveData();
    updateCartCount();
    showCart();
}

// HAPUS ITEM KERANJANG
function removeFromCart(id) {
    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    saveData();
    updateCartCount();
    showCart();
}

// CHECKOUT
function checkout() {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    const total = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    let detail = cart.map(function(item) {
        return item.name + " x" + item.quantity;
    }).join("\n");

    const confirmOrder = confirm(
        "Pesanan kamu:\n" + detail +
        "\n\nTotal: " + rupiah(total) +
        "\n\nKonfirmasi pesanan?"
    );

    if (confirmOrder) {
        alert("Pesanan berhasil dibuat!\nTotal pembayaran: " + rupiah(total));

        cart = [];
        saveData();
        updateCartCount();
        showCart();
    }
}

// TAMPILAN AWAL
showLogin();
saveData();
