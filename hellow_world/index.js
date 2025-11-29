const http = require("http");
const fs = require("fs");
const url = require("url");
const express=require("express")
const app=express()

app.get("/", (req,res)=>{
    return res.send("Hello from home page")
})
app.get("/about", (req,res)=>{
    return res.send("Hello from about page"+req.query.name);
})
app.listen(8000,()=>console.log("erver Started!"));
//const server=http.createServer(app)

// const server = http.createServer((req, res) => {
//     if (req.url === "/favicon.ico") return res.end();

//     const log = `${Date.now()} ${req.method} ${req.url}: New Req received\n`;

//     // IMPORTANT FIX
//     const myUrl = url.parse(req.url, true);

//     console.log("my Url All info:", myUrl);

//     fs.appendFile("log.txt", log, () => {

//         switch (myUrl.pathname) {
//             case "/":
//                 res.end("Hello User, this is your Home page");
//                 break;

//             case "/about":
//                 const username = myUrl.query.username || "Guest";
//                 res.end(`Hello ${username}, this is your About page`);
//                 break;
//             case "/signup":
//                 if(req.method=="GET") res.end("this is sign up page");
//                 else if(req.method=="POST"){
//                     res.end("Success");
//                 }
//                 break;
//             default:
//                 res.end(`404 - Page Not Found: ${myUrl.pathname}`);
//         }
//     });
// });

// server.listen(3000, () => {
//     console.log("Server started on => http://localhost:3000/");
// });

//https://www.npmjs.com/search?q=url
//URL=>Uniform Resource Locator=>https(protocol)domain name (Userfriendly name of ip Address)/path/parameter
///Query parameter extra informmation =>?userId=1&a=2
// | Feature             | POST                  | PUT                  | PATCH                         |
// | ------------------- | --------------------- | -------------------- | ----------------------------- |
// | Purpose             | Create new            | Replace full object  | Update partial object         |
// | Idempotent          | ❌ No                  | ✔ Yes                | ⚠ Maybe                       |
// | Requires full data? | No                    | ✔ Yes                | ❌ No                          |
// | Generates ID        | ✔ Server does         | ❌ No                 | ❌ No                          |
// | Typical Use         | Register, add product | Update profile fully | Update only name, email, city |
