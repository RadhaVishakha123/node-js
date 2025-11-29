const express=require("express")
const URL=require("../modules/url")
const router=express.Router()
router.get("/",async(req,res)=>{
    try {
    const allUrls = await URL.find({});
    return res.render("home", {
      urls: allUrls,
    });
  } catch (err) {
    console.log("Error in /test:", err);
    res.status(500).send("Server Error");
  }
})
module.exports=router;