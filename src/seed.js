import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import ProductModel from "./models/product.model.js";

dotenv.config({ path: new URL("./.env", import.meta.url) });

const products = [
    {
        title: "Rosa Vintage",
        description: "Diseño delicado en tonos rosados.",
        code: "AN001",
        price: 15000,
        stock: 10,
        category: "Press-on",
        status: true,
        thumbnails: []
    },
    {
        title: "Noches de Brillo",
        description: "Diseño elegante con detalles brillantes.",
        code: "AN002",
        price: 18000,
        stock: 8,
        category: "Press-on",
        status: true,
        thumbnails: []
    },
    {
        title: "Chic Neon",
        description: "Colores vibrantes y modernos.",
        code: "AN003",
        price: 16000,
        stock: 12,
        category: "Press-on",
        status: true,
        thumbnails: []
    },
    {
        title: "Natural Glow",
        description: "Estilo natural para todos los días.",
        code: "AN004",
        price: 14000,
        stock: 15,
        category: "Press-on",
        status: true,
        thumbnails: []
    },
    {
        title: "Primavera Pastel",
        description: "Tonos pastel suaves y delicados.",
        code: "AN005",
        price: 17000,
        stock: 10,
        category: "Press-on",
        status: true,
        thumbnails: []
    },
    {
        title: "French Elegance",
        description: "Clásica francesa con terminación delicada.",
        code: "AN006",
        price: 15500,
        stock: 9,
        category: "Press-on",
        status: true,
        thumbnails: []
    },
    {
        title: "Pink Dream",
        description: "Diseño romántico en diferentes tonos de rosa.",
        code: "AN007",
        price: 16500,
        stock: 11,
        category: "Press-on",
        status: true,
        thumbnails: []
    },
    {
        title: "Golden Touch",
        description: "Detalles dorados para un estilo sofisticado.",
        code: "AN008",
        price: 19000,
        stock: 7,
        category: "Press-on",
        status: true,
        thumbnails: []
    },
    {
        title: "Sweet Nude",
        description: "Tonos nude para una apariencia natural.",
        code: "AN009",
        price: 14500,
        stock: 13,
        category: "Press-on",
        status: true,
        thumbnails: []
    },
    {
        title: "Cherry Glam",
        description: "Diseño en tonos cereza con mucho estilo.",
        code: "AN010",
        price: 17500,
        stock: 10,
        category: "Press-on",
        status: true,
        thumbnails: []
    }
];

const seedProducts = async () => {
    try {
        await connectDatabase();

        for (const product of products) {
            await ProductModel.updateOne(
                { code: product.code },
                { $setOnInsert: product },
                { upsert: true }
            );
        }

        console.log("Productos cargados correctamente.");
        console.log("Se verificaron los 10 productos de Ámbar Nails.");
    } catch (error) {
        console.error("Error al cargar los productos:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedProducts();