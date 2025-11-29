const fs = require("fs");
function logReqRes(filename){
    return(req,res,next)=>{
        fs.appendFile(
           filename,
            `${Date.now()} ${req.method} ${req.url}: New Req received\n`,
            err => {
              if (err) console.log(err);
              next();
            }
          );
    }

}
module.exports={
    logReqRes
}