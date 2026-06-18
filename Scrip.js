let cart = JSON.parse(localStorage.getItem("acdb_cart")) || [];
let artists = JSON.parse(localStorage.getItem("acdb_artists")) || [];
let products = JSON.parse(localStorage.getItem("acdb_products")) || [];

function openDashboard() {
    const pass = prompt("Contraseña administrador");

    if (pass === "acdb2026") {
        document.getElementById("dashboard").classList.remove("hidden");
    } else {
        alert("Acceso denegado");
    }
}

function closeDashboard() {
    document.getElementById("dashboard").classList.add("hidden");
}

function changeTitle() {
    const value = document.getElementById("newTitle").value;

    if (!value) return;

    document.getElementById("heroTitle").textContent = value;

    localStorage.setItem("heroTitle", value);
}

function changeStory() {
    const value = document.getElementById("newStory").value;

    if (!value) return;

    document.getElementById("storyText").textContent = value;

    localStorage.setItem("storyText", value);
}

function addArtist() {
    const name = document.getElementById("artistName").value;
    const genre = document.getElementById("artistGenre").value;

    if (!name || !genre) return;

    artists.push({
        name,
        genre
    });

    localStorage.setItem(
        "acdb_artists",
        JSON.stringify(artists)
    );

    renderArtists();

    document.getElementById("artistName").value = "";
    document.getElementById("artistGenre").value = "";
}

function renderArtists() {

    const container =
        document.getElementById("artistsContainer");

    if (!container) return;

    container.innerHTML = "";

    artists.forEach((artist) => {

        container.innerHTML += `
        <div class="card">
            <h3>${artist.name}</h3>
            <p>${artist.genre}</p>
        </div>
        `;

    });
}

function addProduct() {

    const name =
        document.getElementById("productName").value;

    const price =
        Number(document.getElementById("productPrice").value);

    if (!name || !price) return;

    products.push({
        name,
        price
    });

    localStorage.setItem(
        "acdb_products",
        JSON.stringify(products)
    );

    renderProducts();

    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
}

function renderProducts() {

    const container =
        document.getElementById("storeContainer");

    if (!container) return;

    container.innerHTML = "";

    products.forEach((product, index) => {

        container.innerHTML += `
        <div class="card">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>

            <button onclick="addToCart(${index})">
                Agregar al carrito
            </button>
        </div>
        `;

    });
}

function addToCart(index) {

    cart.push(products[index]);

    localStorage.setItem(
        "acdb_cart",
        JSON.stringify(cart)
    );

    renderCart();
}

function removeCartItem(index) {

    cart.splice(index, 1);

    localStorage.setItem(
        "acdb_cart",
        JSON.stringify(cart)
    );

    renderCart();
}

function renderCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartTotal =
        document.getElementById("cartTotal");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += Number(item.price);

        cartItems.innerHTML += `
        <li>
            ${item.name} - $${item.price}
            <button onclick="removeCartItem(${index})">
                X
            </button>
        </li>
        `;

    });

    cartTotal.textContent = total;
}

function loadSavedContent() {

    const title =
        localStorage.getItem("heroTitle");

    const story =
        localStorage.getItem("storyText");

    if (title) {
        document.getElementById("heroTitle").textContent =
            title;
    }

    if (story) {
        document.getElementById("storyText").textContent =
            story;
    }

    renderArtists();
    renderProducts();
    renderCart();
}

window.onload = function () {

    loadSavedContent();

    if (products.length === 0) {

        products.push({
            name: "ACDB T-Shirt",
            price: 499
        });

        products.push({
            name: "ACDB Hoodie",
            price: 899
        });

        products.push({
            name: "ACDB Poster",
            price: 199
        });

        localStorage.setItem(
            "acdb_products",
            JSON.stringify(products)
        );

        renderProducts();
    }
};
