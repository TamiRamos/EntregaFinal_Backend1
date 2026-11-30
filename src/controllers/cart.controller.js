
import cartService from "../services/cart.service.js";

class CartController {

    async create(req, res) {
        try {
            const cart = await cartService.create();

            res.status(201).json({
                status: "success",
                payload: cart
            });

        } catch (error) {
            res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }

    async getAll(req, res) {
        try {
            const carts = await cartService.getAll();

            res.json({
                status: "success",
                payload: carts
            });

        } catch (error) {
            res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }

    async getById(req, res) {
        try {
            const cart = await cartService.getById(req.params.cid);

            res.json({
                status: "success",
                payload: cart
            });

        } catch (error) {
            res.status(404).json({
                status: "error",
                message: error.message
            });
        }
    }

    async addProduct(req, res) {
        try {
            const cart = await cartService.addProduct(
                req.params.cid,
                req.params.pid,
                req.body.quantity ?? 1
            );

            res.json({
                status: "success",
                payload: cart
            });

        } catch (error) {
            res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }

    async updateProduct(req, res) {
        try {
            const cart = await cartService.updateProductQuantity(
                req.params.cid,
                req.params.pid,
                req.body.quantity
            );

            res.json({
                status: "success",
                payload: cart
            });

        } catch (error) {
            res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }

    async removeProduct(req, res) {
        try {
            const cart = await cartService.removeProduct(
                req.params.cid,
                req.params.pid
            );

            res.json({
                status: "success",
                payload: cart
            });

        } catch (error) {
            res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }

    async empty(req, res) {
        try {
            const cart = await cartService.empty(req.params.cid);

            res.json({
                status: "success",
                payload: cart
            });

        } catch (error) {
            res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }

    async delete(req, res) {
        try {
            const cart = await cartService.delete(req.params.cid);

            res.json({
                status: "success",
                payload: cart
            });

        } catch (error) {
            res.status(404).json({
                status: "error",
                message: error.message
            });
        }
    }
}

export default new CartController();
