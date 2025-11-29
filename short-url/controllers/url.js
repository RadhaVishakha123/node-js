const {nanoid}=require("nanoid")
const URL=require("../modules/url");

async function handleGenerateNewShortURL(req,res) {
    const id=nanoid(8);
     const allUrls = await URL.find({});
    const body=req.body;
    if(!body.url) return res.status(400).json({error:"not found"})
   await URL.create({
        shortId:id,
        redirectURL:body.url,
        visitHistory:[]
    })
    return res.render("home",{shortId: id,urls: allUrls});
 //return res.json({id})
}
async function handleGetAnalytics(req,res) {
    const shortId=req.params.shortId;
    const result=await URL.findOne({shortId});
    return res.json({
        totalClicks:result.visitHistory.length,Analytics:result.visitHistory
    })
}
module.exports={
    handleGenerateNewShortURL,handleGetAnalytics
}