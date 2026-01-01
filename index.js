const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let pixels = {};
let cooldown = {};

io.on("connection", (socket) => {
  socket.emit("init", pixels);

  socket.on("place", ({ x, y, color }) => {
    const now = Date.now();
    if (cooldown[socket.id] && now - cooldown[socket.id] < 5000) return;

    cooldown[socket.id] = now;
    pixels[`${x},${y}`] = color;
    io.emit("update", { x, y, color });
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log("Türk Pixel Planet çalışıyor"));
