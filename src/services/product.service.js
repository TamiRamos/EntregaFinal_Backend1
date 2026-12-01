
import mongoose from "mongoose";
import productRepository from "../repositories/product.repository.js";

class ProductService {

    async create(data) {
        const requiredFields = [
            "title",
            "description",
            "code",
            "price",
            "stock",
            "category"
        ];

        for (const field of requiredFields) {
            if (
                data[field] === undefined ||
                data[field] === null ||
                data[field] === ""
            ) {
                throw new Error(`El campo ${field} es obligatorio`);
            }
        }

        return await productRepository.create(data);
    }

    async getAll(query = {}) {
        const page = Math.max(
            1,
            parseInt(query.page, 10) || 1
        );

        const limit = Math.min(
            100,
            Math.max(1, parseInt(query.limit, 10) || 10)
        );

        const filter = {};

        if (query.category) {
            filter.category = query.category;
        }

        if (query.status === "true" || query.status === "false") {
            filter.status = query.status === "true";
        }

        let sort = {};

        if (query.sort === "asc") {
            sort = { price: 1 };
        } else if (query.sort === "desc") {
            sort = { price: -1 };
        }

        const total = await productRepository.count(filter);

        const products = await productRepository.findAll(
            filter,
            {
                sort,
                skip: (page - 1) * limit,
                limit
            }
        );

        const totalPages = Math.ceil(total / limit);

        return {
            status: "success",
            payload: products,
            totalPages,
            page,
            hasPrevPage: page > 1,
            hasNextPage: page < totalPages,
            prevPage: page > 1 ? page - 1 : null,
            nextPage: page < totalPages ? page + 1 : null
        };
    }

    async getById(id) {
        if (!mongoose.isValidObjectId(id)) {
            throw new Error("ID de producto inválido");
        }

        const product = await productRepository.findById(id);

        if (!product) {
            throw new Error("Producto no encontrado");
        }

        return product;
    }

    async update(id, data) {
        if (!mongoose.isValidObjectId(id)) {
            throw new Error("ID de producto inválido");
        }

        const product = await productRepository.update(id, data);

        if (!product) {
            throw new Error("Producto no encontrado");
        }

        return product;
    }

    async delete(id) {
        if (!mongoose.isValidObjectId(id)) {
            throw new Error("ID de producto inválido");
        }

        const product = await productRepository.delete(id);

        if (!product) {
            throw new Error("Producto no encontrado");
        }

        return product;
    }
}

export default new ProductService();
