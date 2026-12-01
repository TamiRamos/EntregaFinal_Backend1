
import express from "express";
import { engine } from "express-handlebars";
import path from "path";
import { fileURLToPath } from "url";

import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import viewRoutes from "./routes/view.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Configuración de Handlebars
app.engine(
    "handlebars",
    engine({
        defaultLayout: "main",
        layoutsDir: path.join(__dirname, "views/layouts"),
        helpers: {
            eq: (a, b) => a === b
        }
    })
);


app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

// Rutas de la API
app.use("/api/products", productRoutes);
app.use("/api/carts", cartRoutes);

// Rutas de las vistas
app.use("/", viewRoutes);

// Ruta para comprobar el funcionamiento
app.get("/health", (req, res) => {

    res.json({
        status: "success",
        message: "API funcionando correctamente"
    });

});

// Ruta inexistente
app.use((req, res) => {

    res.status(404).json({
        status: "error",
        message: "Ruta no encontrada"
    });

});

export default app;

