const express = require('express');
const http = require('http');
const path= require('path');
const { Server } = require('socket.io');



const app =express();
const server= http.createServer(app);
//console.log(path.join(__dirname,'public/index.html'))
const io = new Server(server);


app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'public/index.html'))
})

io.on('connection', (socket) => {
  //console.log('a user connected');
  socket.on('messagefromfrontend', (msg)=>{
console.log(msg);
//io.emit('messagefrombackend', 'Hello from backend');
io.emit('messagefrombackend', `${socket.id}: ${msg}`);
 })
});

server.listen(5000,()=>{
    console.log('server is ruunning on http://localhost:5000')
})