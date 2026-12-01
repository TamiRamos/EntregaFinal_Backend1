
const productForm = document.getElementById("product-form");

if (productForm) {
    const formMessage = document.getElementById("form-message");

    productForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = productForm.querySelector('button[type="submit"]');

        const product = {
            title: document.getElementById("title").value.trim(),
            description: document.getElementById("description").value.trim(),
            code: document.getElementById("code").value.trim(),
            price: Number(document.getElementById("price").value),
            stock: Number(document.getElementById("stock").value),
            category: document.getElementById("category").value.trim(),
            status: document.getElementById("status").checked,
            thumbnails: []
        };

        if (
            !product.title ||
            !product.description ||
            !product.code ||
            !product.category ||
            !Number.isFinite(product.price) ||
            product.price < 0 ||
            !Number.isInteger(product.stock) ||
            product.stock < 1
        ) {
            formMessage.textContent = "Completá todos los campos con valores válidos.";
            formMessage.style.color = "red";
            return;
        }

        try {
            submitButton.disabled = true;
            formMessage.textContent = "Verificando producto...";

            // Buscar si ya existe un producto con el mismo código.
            const productsResponse = await fetch(
                "/api/products?limit=100&page=1"
            );

            const productsResult = await productsResponse.json();

            if (!productsResponse.ok || productsResult.status === "error") {
                throw new Error("No se pudieron consultar los productos.");
            }

            const products = productsResult.payload || [];

            const existingProduct = products.find(item =>
                String(item.code).trim().toLowerCase() ===
                product.code.toLowerCase()
            );

            let response;
            let result;

            if (existingProduct) {
                // Si existe, solamente se suman las unidades.
                const newStock =
                    Number(existingProduct.stock) + product.stock;

                response = await fetch(
                    `/api/products/${existingProduct._id}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            stock: newStock,
                            status: product.status || existingProduct.status
                        })
                    }
                );

                result = await response.json();

                if (!response.ok || result.status === "error") {
                    throw new Error(
                        result.message || "No se pudo actualizar el stock."
                    );
                }

                formMessage.textContent =
                    `Se agregaron ${product.stock} unidades a ${existingProduct.title}. Nuevo stock: ${newStock}.`;

            } else {
                // Si no existe, se crea el producto nuevo.
                response = await fetch("/api/products", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(product)
                });

                result = await response.json();

                if (!response.ok || result.status === "error") {
                    throw new Error(
                        result.message || "No se pudo crear el producto."
                    );
                }

                formMessage.textContent =
                    `¡Producto ${product.title} creado correctamente!`;
            }

            formMessage.style.color = "green";

            productForm.reset();
            document.getElementById("status").checked = true;

        } catch (error) {
            formMessage.textContent = error.message;
            formMessage.style.color = "red";

        } finally {
            submitButton.disabled = false;
        }
    });
}
