require('dotenv').config()
const app = require('./src/app')

const { createServer } = require("http");
const { Server } = require("socket.io");
const generateResponse = require('./src/services/ai.services');
const { text } = require('stream/consumers');

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true
  }
});
const chatHistory = [

]
io.on("connection", (socket) => {
  console.log("A user connected");
   

  socket.on("message", async(data)=>{
       console.log("Ai message received",data)
       chatHistory.push({
         role:"user",
         parts:[{text:data}]
       })

      const response = await generateResponse(chatHistory)
      console.log("Ai Response ",response)
      chatHistory.push({
        role:"model",
        parts:[{text:response}]
      })
      socket.emit("ai-message-response",{response})
  })
  
  socket.on("disconnect",()=>{
    console.log("A user disconnected")
  })
});

httpServer.listen(3000,()=>{
    console.log("Server is running at the port 3000")
});


//server fire to client listen 
//agar client fire to server listen
