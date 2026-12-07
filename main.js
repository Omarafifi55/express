const express = require ("express");
const app = express();
const path = require("node:path");
const fs= require("node:fs/promises")
 const pathusers=path.resolve("user.json")

async function readfile() {
 

  const data = await fs.readFile(pathusers, "utf-8");
    return JSON.parse(data);

}


async function writeFile(users) {

    await fs.writeFile(pathusers,JSON.stringify(users,null,2))
    
}



const port =3000;
const flag =true;

let AuthontMiddleWare = (req,res,next)=>{
    if(flag){
        next();
    }else{
        next(new Error("Error  middleware"))
    }
}


app.use(AuthontMiddleWare);

app.use(express.json());

app.get("/user",async(req,res,next)=>{
const users=await readfile()

    res.status(200).json({users})
})


app.get("/search", async (req, res, next) => {
    const { age, name } = req.query;
    const users = await readfile();

    let result = users;

    if (age) {
        result = result.filter(user => user.age <= Number(age));
    }

    if (name) {
        result = result.filter(
            user => user.name.toLowerCase() === name.toLowerCase()
        );
    }

    if (result.length === 0) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ users: result });
});
app.get("/:id",async(req,res,next)=>{

    const {id} = req.params;
const users=await readfile()

    const userFind= users.find((user)=>user.id===Number(id))
    if (!userFind) {

        res.status(404).json({message:"not found"})
    }
    else{
        res.status(200).json({userFind})

    }

   
})

app.post("/user", async(req,res,next)=>{
const {name,email,password,age}= req.body;
const users = await readfile();

console.log({name ,email , password,age });
const emailExist= users.find((user)=>user.email===email)
if (emailExist) {
 return   res.status(409).json({message:"email already exist"})
    
}
let user={id:users[users.length-1].id+1,name ,email , password,age}
 users.push(user)
await writeFile(users);

    res.json({message:"created email successfully",user})
})

app.patch("/user/:id",async(req,res,next)=>{
    const {id}=req.params;   
const {name,email,password,age}= req.body;
const users =await readfile();
const userfind= users.find((user)=>user.id===Number(id))
 if (!userfind) {

        res.status(404).json({message:"not found"})
    }
    Object.assign(userfind, { name, email, password, age });
     await writeFile(users);

        res.status(200).json({
            message: "user updated successfully",
            user: userfind
        });


})

app.delete("/user/:id",async(req,res,next)=>{
const {id}=req.params;
const users=await readfile()
const userIndex = users.findIndex(
            (user) => user.id === Number(id)
        );

        if (userIndex === -1) {
            return res.status(404).json({
                message: "not found"
            });
        }
     const deleteUser = users.splice(userIndex, 1);

        await writeFile(users);

    
    res.status(200).json({message: "user deleted"})
})

app.use((err, req, res, next) => {
 
  res.status(500).json({
    message :err.message || (" server error"),
    err,
    success:false,
    stack:err.stack,
  })
});




app.all("{/*dommy}",(req,res,next)=>{

   res.status(404).json({message :"page not found" });
})


app.listen(port,()=>{
    console.log(`server is running port ${port}` );
    
}
)

// postman
// https://www.postman.com/satellite-technologist-50911513-s-team/workspace/study/request/42582881-ebf91649-519d-4311-bf0d-b599ffcd62b9?action=share&creator=42582881&ctx=documentation


