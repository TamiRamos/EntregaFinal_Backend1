
import productService from "../services/product.service.js";
import { emitProductChange } from "../sockets/product.socket.js";

class ProductController {

    async create(req, res) {
        try {
            const product = await productService.create(req.body);

            emitProductChange("product:created", product);

            res.status(201).json({
                status: "success",
                payload: product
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
            const result = await productService.getAll(req.query);

            res.json(result);

        } catch (error) {
            res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }

    async getById(req, res) {
        try {
            const product = await productService.getById(req.params.pid);

            res.json({
                status: "success",
                payload: product
            });

        } catch (error) {
            res.status(404).json({
                status: "error",
                message: error.message
            });
        }
    }

    async update(req, res) {
        try {
            const product = await productService.update(
                req.params.pid,
                req.body
            );

            emitProductChange("product:updated", product);

            res.json({
                status: "success",
                payload: product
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
            const product = await productService.delete(req.params.pid);

            emitProductChange("product:deleted", {
                _id: product._id
            });

            res.json({
                status: "success",
                payload: product
            });

        } catch (error) {
            res.status(404).json({
                status: "error",
                message: error.message
            });
        }
    }
}

export default new ProductController();
