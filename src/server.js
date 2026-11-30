import dotenv from "dotenv";
import http from "http";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";
import { initializeSockets } from "./sockets/product.socket.js";

dotenv.config({ path: new URL("./.env", import.meta.url) });

console.log("MONGO_URL cargada:", Boolean(process.env.MONGO_URL));

const PORT = process.env.PORT || 8080;

const startServer = async () => {
    try {
        await connectDatabase();

        const server = http.createServer(app);
        initializeSockets(server);

        server.listen(PORT, () => {
            console.log(`Servidor iniciado en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Error al iniciar el servidor:", error.message);
        process.exit(1);
    }
};

startServer();
