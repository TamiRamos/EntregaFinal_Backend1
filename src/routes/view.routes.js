
import { Router } from "express";
import ProductModel from "../models/product.model.js";
import productService from "../services/product.service.js";

const router = Router();

// Vista del carrito
router.get("/", (req, res) => {
    res.render("cart", {
        title: "Mi carrito"
    });
});

// Catálogo con filtros y paginación
router.get("/products", async (req, res) => {
    try {
        const result = await productService.getAll(req.query);
        const categories = await ProductModel.distinct("category");

        const previousQuery = new URLSearchParams(req.query);
        previousQuery.set("page", result.prevPage || 1);

        const nextQuery = new URLSearchParams(req.query);
        nextQuery.set("page", result.nextPage || 1);

        res.render("products", {
            title: "Nuestros productos",
            products: result.payload.map(product =>
    typeof product.toObject === "function"
        ? product.toObject()
        : product
),
            page: result.page,
            totalPages: result.totalPages,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevUrl: `/products?${previousQuery.toString()}`,
            nextUrl: `/products?${nextQuery.toString()}`,
            categories,
            selectedCategory: req.query.category || "",
            selectedStatus: req.query.status || "",
            selectedSort: req.query.sort || ""
        });
    } catch (error) {
        console.error("Error al cargar productos:", error);
        res.status(500).send("Error al cargar los productos");
    }
});
router.get("/products/:pid", async (req, res) => {
    try {
        const product = await productService.getById(req.params.pid);

        res.render("productdetail", {
            title: product.title,
            product: typeof product.toObject === "function"
                ? product.toObject()
                : product
        });

    } catch (error) {
        console.error("Error al cargar el detalle:", error);
        res.status(404).send("No se encontró el producto solicitado");
    }
});

// Resumen de compra
router.get("/thankyou", (req, res) => {
    res.render("thankyou", {
        title: "Gracias por tu compra"
    });
});

// Productos en tiempo real
router.get("/realtimeproducts", async (req, res) => {
    try {
        const products = await ProductModel.find({}).lean();

        res.render("realtimeproducts", {
            title: "Productos en tiempo real",
            products
        });

    } catch (error) {
        console.error("Error al cargar productos:", error);
        res.status(500).send("Error al cargar los productos");
    }
});

export default router;
