
const socket = io();

const productList = document.getElementById("product-list");

function renderProduct(product) {
    if (!productList || !product) return;

    const emptyMessage = document.getElementById("empty-message");

    if (emptyMessage) {
        emptyMessage.remove();
    }

    let article = document.getElementById(`product-${product._id}`);

    if (!article) {
        article = document.createElement("article");
        article.className = "product";
        article.id = `product-${product._id}`;
        productList.prepend(article);
    }

    const imageContainer = document.createElement("div");
    imageContainer.className = "product-image";

    if (product.thumbnails && product.thumbnails.length > 0) {
        const image = document.createElement("img");
        image.src = product.thumbnails[0];
        image.alt = product.title || "Producto";
        imageContainer.appendChild(image);
    } else {
        const placeholder = document.createElement("div");
        placeholder.className = "image-placeholder";
        placeholder.textContent = "✧";
        imageContainer.appendChild(placeholder);
    }

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category || "General";

    imageContainer.appendChild(category);

    const info = document.createElement("div");
    info.className = "product-info";

    const title = document.createElement("h3");
    title.textContent = product.title || "Producto";

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description || "";

    const details = document.createElement("div");
    details.className = "product-details";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = `$${product.price ?? 0}`;

    const stock = document.createElement("span");
    stock.className = "product-stock";
    stock.textContent = `Stock: ${product.stock ?? 0}`;

    details.append(price, stock);

    const status = document.createElement("span");

    if (product.status !== false) {
        status.className = "status-available";
        status.textContent = "Disponible";
    } else {
        status.className = "status-unavailable";
        status.textContent = "No disponible";
    }

    info.append(title, description, details, status);

    article.replaceChildren(imageContainer, info);
}

socket.on("product:created", renderProduct);

socket.on("product:updated", renderProduct);

socket.on("product:deleted", (product) => {
    const article = document.getElementById(`product-${product._id}`);

    if (article) {
        article.remove();
    }

    if (productList && productList.children.length === 0) {
        const emptyMessage = document.createElement("div");
        emptyMessage.id = "empty-message";
        emptyMessage.className = "empty-state";

        const symbol = document.createElement("span");
        symbol.textContent = "✧";

        const title = document.createElement("h3");
        title.textContent = "Todavía no hay productos";

        const description = document.createElement("p");
        description.textContent = "Cuando agregues productos aparecerán en esta sección.";

        emptyMessage.append(symbol, title, description);
        productList.appendChild(emptyMessage);
    }
});
