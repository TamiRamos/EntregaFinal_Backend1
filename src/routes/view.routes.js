import { Router } from "express";
import ProductModel from "../models/product.model.js";

const router = Router();

router.get("/", (req, res) => {
    res.render("cart", { title: "Mi carrito" });
});

router.get("/products", async (req, res) => {
    try {
        const products = await ProductModel.find({}).sort({ title: 1 }).lean();

        res.render("products", {
            title: "Nuestros productos",
            products
        });
    } catch (error) {
        console.error("Error al cargar productos:", error);
        res.status(500).send("Error al cargar los productos");
    }
});

router.get("/thankyou", (req, res) => {
    res.render("thankyou", { title: "Gracias por tu compra" });
});

router.get("/realtimeproducts", async (req, res) => {
    try {
        const products = await ProductModel.find({}).lean();

        res.render("realtimeproducts", {
            title: "Productos en tiempo real",
            products
        });
    } catch (error) {
        res.status(500).send("Error al cargar los productos");
    }
});

export default router;