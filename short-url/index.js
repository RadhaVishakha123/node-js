const express=require("express")
const urlRouter=require("./routes/url")
const URL=require("./modules/url");
const path=require("path")
const staticRouter=require("./routes/staticRouter")
const {mongodbConnect}=require("./connection")
const port=8001;
const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}))
mongodbConnect("mongodb+srv://vjangir_db_user:Tech1mini@cluster0.uaeiyqj.mongodb.net/UserProfile?appName=Cluster0"
)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("Mongo Error:", err));
app.use("/url",urlRouter);
//static router
app.use("/",staticRouter);
//Using the ejs 
app.set("view engine","ejs");
//Path of render file
app.set("views",path.resolve("./views"));
// app.get("/test", async (req, res) => {
//   try {
//     const allUrls = await URL.find({});
//     return res.render("home", {
//       urls: allUrls,
//     });
//   } catch (err) {
//     console.log("Error in /test:", err);
//     res.status(500).send("Server Error");
//   }
// });

app.get("/:shortId",async(req,res)=>{
    const shortId=req.params.shortId;
    const entry=await URL.findOneAndUpdate({
        shortId,
    },{
        $push:{visitHistory:{timestamp:Date.now()}}
    },{ new: true });
    res.redirect(entry.redirectURL);
})
//mvc in nodejs mvc pattren,server side rendering,ceret the comtome url shortener using node.js
app.listen(port,()=>{console.log(`server started on port ${port}`)})