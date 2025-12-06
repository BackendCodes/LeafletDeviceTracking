const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const { Server } = require("socket.io");
const http = require("http");
const { Socket } = require("dgram");
const app = express();

const server = http.createServer(app);
const io = new Server(server);
app.set("view engine", "ejs");
app.set(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

io.on("connection", (socket) => {
  const id = socket.id;
  console.log("user is connected", socket.id);

  socket.on('locations',(lat,long)=>{
    io.emit('updatelocation',socket.id,lat,long)
    
  })

  socket.on('disconnect',()=>{
    io.emit('user-disconnected',socket.id)
  })

});

app.get("/", (req, res) => {
  res.render("index");
});

const PORT = process.env.PORT || 3000;
server.listen(PORT,'0.0.0.0', () => console.log(`Server running on port ${PORT}`));
