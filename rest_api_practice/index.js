const express=require("express")
const fs=require("fs")
const app=express();
const port=3000;
const Users=require("./MOCK_DATA.json")
app.use(express.urlencoded({extended:true}))
app.get('/api/users',(req,res)=>{
    return res.json(Users)
})
app.use((req,res,next)=>{
   fs.appendFile(
    "log.txt",
    `${Date.now()} ${req.method} ${req.url}: New Req received\n`,
    (err) => {
      if (err) console.log(err);
      next(); // move to next middleware
    }
  );
})
app.get('/users',(req,res)=>{
    const html=`<ul>
    ${Users.map(User=>`<li>${User.first_name}</li>`).join("")}
    
    </ul>`
    return res.send(html)
})

//dinamic meanning change the id in url 
app.route('/api/users/:id').get((req,res)=>{
    const id=Number(req.params.id);
    const user=Users.find(user=>user.id==id);
    res.json(user);
}).patch((req,res)=>{
    const id=Number(req.params.id);
    const body=req.body;
    const userIndex=Users.findIndex(user=>user.id==id)
    if(userIndex==-1){
        return res.status(404).json({ error: "User not found" })
    }
    Users[userIndex]={...Users[userIndex],...body}
    fs.writeFile('MOCK_DATA.json',JSON.stringify(Users),(err,data)=>{
     return res.json({status:"success",user:Users[userIndex]})
    })


}).delete((req, res) => {
    const id = Number(req.params.id);

    const userIndex = Users.findIndex(user => user.id == id);
    if (userIndex === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    Users.splice(userIndex, 1);

    fs.writeFile("MOCK_DATA.json", JSON.stringify(Users), () => {
        return res.json({ status: "deleted", id });
    });
})

app.post('/api/users',(req,res)=>{
    const body=req.body;
    Users.push({id:Users.length+1,...body});
    fs.writeFile('MOCK_DATA.json',JSON.stringify(Users),(err,data)=>{
return res.json({status:"success",id:Users.length});
    })
    console.log(body)

})
app.listen(port,()=>console.log("server Started!"))