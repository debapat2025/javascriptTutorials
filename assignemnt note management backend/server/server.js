const express= require('express');
const http=require('http');
const cors=require('cors')
const connecttoDb=require('./database/db.js');
const noteRoute= require('./routes/note-route.js');

const app =express();
const server=http.createServer(app);

connecttoDb();
//middleware
app.use(cors());
app.use(express.json());

//routes
app.use('/api',noteRoute)

app.use('/',(req,res)=>{
res.send("It is note management backend")
})



server.listen(5000,()=>{
    console.log("server is running on port 5000 http://localhost:5000")
})