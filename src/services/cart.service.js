
import mongoose from "mongoose";
import productRepository from "../repositories/product.repository.js";
import cartRepository from "../repositories/cart.repository.js";

class CartService {

    async create() {
        return await cartRepository.create({
            products: []
        });
    }

    async getAll() {
        return await cartRepository.findAll();
    }

    async getById(id) {
        if (!mongoose.isValidObjectId(id)) {
            throw new Error("ID de carrito inválido");
        }

        const cart = await cartRepository.findById(id);

        if (!cart) {
            throw new Error("Carrito no encontrado");
        }

        return cart;
    }

    async addProduct(cartId, productId, quantity = 1) {
        if (
            !mongoose.isValidObjectId(cartId) ||
            !mongoose.isValidObjectId(productId)
        ) {
            throw new Error("ID de carrito o producto inválido");
        }

        const qty = Number(quantity);

        if (!Number.isInteger(qty) || qty < 1) {
            throw new Error("La cantidad debe ser mayor a cero");
        }

        const cart = await cartRepository.findByIdWithoutPopulate(cartId);

        if (!cart) {
            throw new Error("Carrito no encontrado");
        }

        const product = await productRepository.findById(productId);

        if (!product) {
            throw new Error("Producto no encontrado");
        }

        if (!product.status) {
            throw new Error("Este producto no está disponible");
        }

        const existingProduct = cart.products.find(
            item => item.product.toString() === productId
        );

        const currentQuantity = existingProduct
            ? existingProduct.quantity
            : 0;

        if (currentQuantity + qty > product.stock) {
            throw new Error("No hay suficiente stock disponible");
        }

        if (existingProduct) {
            existingProduct.quantity += qty;
        } else {
            cart.products.push({
                product: productId,
                quantity: qty
            });
        }

        await cart.save();

        return await cartRepository.findById(cartId);
    }

    async updateProductQuantity(cartId, productId, quantity) {
        if (
            !mongoose.isValidObjectId(cartId) ||
            !mongoose.isValidObjectId(productId)
        ) {
            throw new Error("ID de carrito o producto inválido");
        }

        const qty = Number(quantity);

        if (!Number.isInteger(qty) || qty < 1) {
            throw new Error("La cantidad debe ser mayor a cero");
        }

        const cart = await cartRepository.findByIdWithoutPopulate(cartId);

        if (!cart) {
            throw new Error("Carrito no encontrado");
        }

        const item = cart.products.find(
            product => product.product.toString() === productId
        );

        if (!item) {
            throw new Error("El producto no está en el carrito");
        }

        const product = await productRepository.findById(productId);

        if (!product || !product.status) {
            throw new Error("El producto no está disponible");
        }

        if (qty > product.stock) {
            throw new Error("No hay suficiente stock disponible");
        }

        item.quantity = qty;

        await cart.save();

        return await cartRepository.findById(cartId);
    }

    async removeProduct(cartId, productId) {
        if (
            !mongoose.isValidObjectId(cartId) ||
            !mongoose.isValidObjectId(productId)
        ) {
            throw new Error("ID de carrito o producto inválido");
        }

        const cart = await cartRepository.findByIdWithoutPopulate(cartId);

        if (!cart) {
            throw new Error("Carrito no encontrado");
        }

        cart.products = cart.products.filter(
            item => item.product.toString() !== productId
        );

        await cart.save();

        return await cartRepository.findById(cartId);
    }

    async empty(id) {
        if (!mongoose.isValidObjectId(id)) {
            throw new Error("ID de carrito inválido");
        }

        const cart = await cartRepository.findByIdWithoutPopulate(id);

        if (!cart) {
            throw new Error("Carrito no encontrado");
        }

        cart.products = [];

        await cart.save();

        return await cartRepository.findById(id);
    }

    async delete(id) {
        if (!mongoose.isValidObjectId(id)) {
            throw new Error("ID de carrito inválido");
        }

        const cart = await cartRepository.delete(id);

        if (!cart) {
            throw new Error("Carrito no encontrado");
        }

        return cart;
    }
}

export default new CartService();
