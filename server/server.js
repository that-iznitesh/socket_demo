// const express = require('express');
// const PORT = process.env.PORT || 5000;
// const cors = require('cors');
// const http = require('http');
// const {Server }= require('socket.io');

// const app = express();

// app.use(cors());

// app.get('/', (req, res) => {
//     res.send('Hello World!');
// });

// // wrap kiya gya hai aap ko server ke andar socket.io ke liye
// const server=http.createServer(app);

// // socket.io ka instance create kiya gya hai
// const io = new Server(server, {
//     cors: {
//         origin: "http://localhost:5173"
//     }
// });

// // jab bhi koi user connect hoga(event listener) to ye function call hoga
// io.on("connection", (socket) => {
//     console.log("User Connected :", socket.id);

//     // jab b koi message aayega to ye function call hoga
//     socket.on("message", (data) => {
//         console.log(data);
//     });

// // // sab user ko chala jayega ye message bian referes kiye
// //            Client1

// //          ↗

// // Server -------- Client2

// //          ↘

// //            Client3
// //     io.emit("welcome", "Welcome Nitesh");

// // Sirf jis client ka socket object hai, usko send karega.
//     socket.emit("welcome", "Welcome Nitesh");
// });

// server.listen(PORT, () => {
//     console.log("Server Started");
// });



// MINI WHATSAP
// const express = require('express');
// const PORT = process.env.PORT || 5000;
// const cors = require('cors');
// const http = require('http');
// const {Server }= require('socket.io');

// const app = express();

// app.use(cors());

// app.get('/', (req, res) => {
//     res.send('Hello World!');
// });

// const server=http.createServer(app);

// const io = new Server(server, {
//     cors: {
//         origin: "http://localhost:5173"
//     }
// });

// io.on("connection", (socket) => {
//     console.log(socket.id, "Connected");

//     socket.on("message", (msg) => {
//         console.log(msg);
//         // sab ko bhejta hai including sender
//         io.emit("message", msg);

//         // srf dusre clients ko bhejta hai except sender
//         // socket.broadcast.emit("message", msg);
//     });

// });

// server.listen(PORT, () => {
//     console.log("Server Started");
// });

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connection", (socket) => {
 
  console.log(socket.id, "Connected");

  socket.on("join-room", (room) => {
    socket.join(room);
    console.log(`${socket.id} joined ${room}`);
  });

  socket.on("message", ({ room, message }) => {
    io.to(room).emit("message", message);
  });

});

server.listen(5000, () => {
  console.log("Server Started");
});