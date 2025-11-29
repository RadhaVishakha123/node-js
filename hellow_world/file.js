const fs =require("fs")
//client send request
//Event Queue (first in first out)=>event loop process the non blocking operations  and responce to the client
//if request is blocking ,then this go
//event loop blocking operations ,then thread pool(size 4) (in this thead or worker that assign to the blocking request afetr done the work that return the result)

fs.writeFileSync("./text.txt","hello User thisis syns text");
fs.appendFileSync("text.txt",`\n${Date.now()} this is you login time`)

//// non blocking request
//fs.writeFile("./text.txt","hello User thisis Asyns text",(err)=>{});
//Bloking
// console.log("1")
//  const result=fs.readFileSync("./text.txt","utf-8") //encode the file in utf-8// syns return the result
//  console.log(result);
//  console.log("2")
// console.log("3")
//Asyns not return the result non-blocking
console.log("1")
fs.readFile("./text.txt","utf-8",(err,result)=>{
    if(err){
        console.log(err);
    }
    else{
        console.log(result);
    }
})
console.log("2")
//copy one file content to another file
fs.cpSync("./text.txt","./copy.txt");
//delete the file
//fs.unlinkSync("./.text.txt")
fs.mkdirSync("Doc/a/b/",{recursive:true})
