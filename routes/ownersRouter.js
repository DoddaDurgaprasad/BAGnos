const express=require('express');
const router=express.Router();
const ownermodel=require("../models/ownermodel");


router.get("/",function(req,res){
       res.send("hey");
});

  if(process.env.NODE_ENV==="development"){
     // NODE_ENV is an environment variable that is used to specify the environment in which the application is running. It can have values like "development", "production", "test", etc. In this code snippet, the value of NODE_ENV is being logged to the console. This can be useful for debugging purposes, as it allows you to see which environment your application is running in and make decisions based on that. For example, you might want to enable certain features or use different configurations based on whether you are in development or production mode.

router.post("/create",async function(req,res){
       let owners=await ownermodel.find();
       if(owners.length>0){
              return res.send(500).send("you dont have permission to create a new owner");
       }
       let {fullname,email,password}=req.body;
  let createdOwner=await ownermodel.create({
    fullname,
    email,
      password,
          
  });
  res.send(createdOwner);
});
  }
module.exports=router;