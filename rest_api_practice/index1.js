const express = require("express");
const fs = require("fs");
const {connectMongoDb}=require("./connection")
const User=require("./module/user")
const UserRouter=require("./routes/user")
const {logReqRes}=require("./middlewares/index")
const app = express();
const port = 3000;

// 🔗 MONGOOSE CONNECTION
connectMongoDb(
  "mongodb+srv://vjangir_db_user:Tech1mini@cluster0.uaeiyqj.mongodb.net/UserProfile?appName=Cluster0"
)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("Mongo Error:", err));

app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // for JSON body
// 📝 MIDDLEWARE for logging
app.use(logReqRes("log.txt"));
//router
app.use("/api/users",UserRouter)
// 🚀 START SERVER
app.listen(port, () => console.log("Server Started!"));
