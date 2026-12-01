
const catalogSocket = io();

catalogSocket.on("product:created", () => {
    window.location.reload();
});

catalogSocket.on("product:updated", () => {
    window.location.reload();
});

catalogSocket.on("product:deleted", () => {
    window.location.reload();
});
