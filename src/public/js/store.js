
const CART_ID_KEY = "ambarCartId";
const ORDER_KEY = "ambarLastOrder";

let cartId = localStorage.getItem(CART_ID_KEY);
let cart = [];
let cartReady = false;

const API = "/api/carts";

function formatPrice(value) {
    return Number(value).toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    });
}

async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const data = await response.json();

    if (!response.ok || data.status === "error") {
        throw new Error(data.message || "Ocurrió un error");
    }

    return data.payload;
}

// CREAR O RECUPERAR CARRITO

async function initializeCart() {
    try {
        if (cartId) {
            try {
                const existingCart = await request(`${API}/${cartId}`);

                if (existingCart && existingCart._id) {
                    cart = existingCart.products || [];
                    cartReady = true;
                    return;
                }
            } catch (error) {
                console.warn("El carrito anterior no pudo recuperarse.");
                localStorage.removeItem(CART_ID_KEY);
                cartId = null;
            }
        }

        const newCart = await request(API, {
            method: "POST"
        });

        cartId = newCart._id;
        localStorage.setItem(CART_ID_KEY, cartId);

        cart = newCart.products || [];
        cartReady = true;

    } catch (error) {
        console.error("Error al iniciar el carrito:", error);
        alert("No se pudo conectar con el carrito. Intentá nuevamente.");
    }
}

async function refreshCart() {
    const updatedCart = await request(`${API}/${cartId}`);

    cart = updatedCart.products || [];

    updateProductControls();
    renderCart();
}

// FUNCIONES DEL CATÁLOGO

function updateProductControls() {
    document.querySelectorAll(".product-buy").forEach(container => {
        const id = container.dataset.id;

        const product = cart.find(item => {
            const productId = item.product?._id || item.product;
            return String(productId) === String(id);
        });

        const addButton = container.querySelector(".add-button");
        const quantityControl = container.querySelector(".quantity-control");
        const quantityValue = container.querySelector(".quantity-value");

        if (!addButton || !quantityControl || !quantityValue) return;

        if (product) {
            addButton.hidden = true;
            quantityControl.hidden = false;
            quantityValue.textContent = product.quantity;
        } else {
            addButton.hidden = false;
            quantityControl.hidden = true;
        }
    });
}

document.querySelectorAll(".product-buy").forEach(container => {
    const addButton = container.querySelector(".add-button");
    const minusButton = container.querySelector(".quantity-minus");
    const plusButton = container.querySelector(".quantity-plus");

    const id = container.dataset.id;
    const stock = Number(container.dataset.stock);

    if (!addButton || !minusButton || !plusButton) return;

    addButton.addEventListener("click", async () => {
        if (!cartReady) return;

        if (stock < 1) {
            alert("Este producto no tiene unidades disponibles.");
            return;
        }

        try {
            await request(`${API}/${cartId}/product/${id}`, {
                method: "POST",
                body: JSON.stringify({ quantity: 1 })
            });

            await refreshCart();

        } catch (error) {
            alert(error.message);
        }
    });

    plusButton.addEventListener("click", async () => {
        if (!cartReady) return;

        const product = cart.find(item => {
            const productId = item.product?._id || item.product;
            return String(productId) === String(id);
        });

        if (!product) return;

        try {
            await request(`${API}/${cartId}/product/${id}`, {
                method: "PUT",
                body: JSON.stringify({
                    quantity: product.quantity + 1
                })
            });

            await refreshCart();

        } catch (error) {
            alert(error.message);
        }
    });

    minusButton.addEventListener("click", async () => {
        if (!cartReady) return;

        const product = cart.find(item => {
            const productId = item.product?._id || item.product;
            return String(productId) === String(id);
        });

        if (!product) return;

        try {
            if (product.quantity <= 1) {
                await request(`${API}/${cartId}/product/${id}`, {
                    method: "DELETE"
                });
            } else {
                await request(`${API}/${cartId}/product/${id}`, {
                    method: "PUT",
                    body: JSON.stringify({
                        quantity: product.quantity - 1
                    })
                });
            }

            await refreshCart();

        } catch (error) {
            alert(error.message);
        }
    });
});

// PÁGINA DEL CARRITO

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout");
const emptyCartButton = document.getElementById("empty-cart");

if (emptyCartButton) {
    emptyCartButton.addEventListener("click", async () => {
        if (!cartReady || cart.length === 0) return;

        try {
            await request(`${API}/${cartId}/empty`, {
                method: "DELETE"
            });

            await refreshCart();

        } catch (error) {
            alert("No se pudo vaciar el carrito: " + error.message);
        }
    });
}

function renderCart() {
    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        if (emptyCartButton) {
            emptyCartButton.disabled = true;
        }

        cartItems.innerHTML = `
            <div class="empty-cart">
                <span>♡</span>
                <h2>Tu carrito está vacío</h2>
                <p>Elegí tus productos favoritos para comenzar tu compra.</p>
            </div>
        `;

        if (cartTotal) {
            cartTotal.textContent = formatPrice(0);
        }

        if (checkoutButton) {
            checkoutButton.disabled = true;
        }

        return;
    }

    if (emptyCartButton) {
        emptyCartButton.disabled = false;
    }

    cart.forEach(item => {
        const product = item.product;

        if (!product || typeof product !== "object") return;

        const id = product._id;
        const quantity = item.quantity;
        const priceValue = Number(product.price);
        const stock = Number(product.stock);

        const article = document.createElement("article");
        article.className = "cart-product";

        const details = document.createElement("div");
        details.className = "cart-product-details";

        const title = document.createElement("h3");
        title.textContent = product.title;

        const price = document.createElement("p");
        price.textContent = `Precio por unidad: ${formatPrice(priceValue)}`;

        const subtotal = document.createElement("strong");
        subtotal.textContent = `Subtotal: ${formatPrice(priceValue * quantity)}`;

        const controls = document.createElement("div");
        controls.className = "cart-controls";

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.disabled = quantity <= 1;

        minus.addEventListener("click", () => changeQuantity(id, quantity - 1));

        const quantityText = document.createElement("span");
        quantityText.textContent = quantity;

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.disabled = quantity >= stock;

        plus.addEventListener("click", () => changeQuantity(id, quantity + 1));

        const remove = document.createElement("button");
        remove.className = "remove-product";
        remove.textContent = "Eliminar";

        remove.addEventListener("click", () => removeProduct(id));

        controls.append(minus, quantityText, plus, remove);
        details.append(title, price, subtotal, controls);
        article.appendChild(details);
        cartItems.appendChild(article);
    });

    const total = cart.reduce((sum, item) => {
        return sum + Number(item.product.price) * item.quantity;
    }, 0);

    if (cartTotal) {
        cartTotal.textContent = formatPrice(total);
    }

    if (checkoutButton) {
        checkoutButton.disabled = cart.length === 0;
    }
}

async function changeQuantity(id, quantity) {
    try {
        await request(`${API}/${cartId}/product/${id}`, {
            method: "PUT",
            body: JSON.stringify({ quantity })
        });

        await refreshCart();

    } catch (error) {
        alert(error.message);
    }
}

async function removeProduct(id) {
    try {
        await request(`${API}/${cartId}/product/${id}`, {
            method: "DELETE"
        });

        await refreshCart();

    } catch (error) {
        alert(error.message);
    }
}

// FINALIZAR COMPRA

if (checkoutButton) {
    checkoutButton.addEventListener("click", async () => {
        if (cart.length === 0 || !cartReady) return;

        const order = {
            products: cart.map(item => ({
                title: item.product.title,
                price: item.product.price,
                quantity: item.quantity
            })),
            total: cart.reduce((sum, item) => {
                return sum + Number(item.product.price) * item.quantity;
            }, 0)
        };

        try {
            await request(`${API}/${cartId}/empty`, {
                method: "DELETE"
            });

            localStorage.setItem(ORDER_KEY, JSON.stringify(order));

            cart = [];

            window.location.href = "/thankyou";

        } catch (error) {
            alert("No se pudo finalizar la compra: " + error.message);
        }
    });
}

// RESUMEN DE LA COMPRA

const orderItems = document.getElementById("order-items");
const orderTotal = document.getElementById("order-total");

function renderOrder() {
    if (!orderItems || !orderTotal) return;

    const order = JSON.parse(localStorage.getItem(ORDER_KEY) || "null");

    if (!order || !order.products || order.products.length === 0) {
        orderItems.innerHTML = "<p>No hay una compra para mostrar.</p>";
        orderTotal.textContent = formatPrice(0);
        return;
    }

    orderItems.innerHTML = "";

   order.products.forEach(product => {
    const item = document.createElement("div");
    item.className = "order-product";

    const name = document.createElement("strong");
    name.textContent = product.title;

    const quantity = document.createElement("span");
    quantity.textContent = `Cantidad: ${product.quantity}`;

    item.appendChild(name);
item.appendChild(document.createElement("br"));
item.appendChild(quantity);

    item.style.marginBottom = "12px";

    orderItems.appendChild(item);
});
    orderTotal.textContent = formatPrice(order.total);
}

// INICIAR LA TIENDA

async function startStore() {
    await initializeCart();

    if (!cartReady) return;

    updateProductControls();
    renderCart();
    renderOrder();
}

startStore();
