
import { Server } from "socket.io";

let io;

export const initializeSockets = (httpServer) => {

    io = new Server(httpServer);

    io.on("connection", (socket) => {

        console.log("Cliente conectado:", socket.id);

        socket.on("disconnect", () => {
            console.log("Cliente desconectado:", socket.id);
        });

    });

    return io;
};

export const emitProductChange = (event, product) => {

    if (io) {
        io.emit(event, product);
    }

};
