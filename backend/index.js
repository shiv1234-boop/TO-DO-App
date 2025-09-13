import express from 'express'
import {collectionName,connection} from './dbConfi.js';
import cors from 'cors'
import { ObjectId } from 'mongodb';
import jwt from 'jsonwebtoken'
import cookieParser from 'cookie-parser';  

const app=express()

app.use(cors({
    origin:'http://localhost:5173',               
    credentials:true                                     
}));
app.use(express.json());
app.use(cookieParser());           


app.get("/",(req,resp)=>{             
    resp.send({
        message:"basic Api done",   
        success:true    
    })
})



app.post("/add-task",verifyJWTtoken, async(req,resp)=>{
    
    const db=await connection();
    const collection= db.collection(collectionName)       
    const result= await collection.insertOne(req.body)
    if(result){
        resp.send({message:'new task added',success:true,result})
    }
    else{
        resp.send({message:'task not added',success:false})                             
    }

    
})

app.get("/tasks",verifyJWTtoken, async(req,resp)=>{

    const db=await connection();          
     
     
    const collection= db.collection(collectionName);
    const result=await collection.find().toArray();

    if(result){
        resp.send({message:'task list fetched',success:true,result})
    }
    else{
        resp.send({message:'error try after sometime',success:false})   
    }     
})


  

app.get("/task/:id",async(req,resp)=>{

    const db=await connection();
    
    const collection= db.collection(collectionName);
    const id=req.params.id
    const result=await collection.findOne({_id:new ObjectId(id)})

    if(result){
        resp.send({message:'task  fetched',success:true,result})
    }
    else{
        resp.send({message:'error try after sometime',success:false}) 
    }     
})

app.put("/update-task",verifyJWTtoken, async(req,resp)=>{  
    const db=await connection();

    const collection=  db.collection(collectionName)

    const {_id, ...fields}=req.body;
    const update={$set:fields}                   
    console.log(fields);         
    const result=await collection.updateOne({_id:new ObjectId(_id)},update)    
    if(result){
        resp.send({message:'task data updated',success:true,result})             
    }
    else{
        resp.send({message:'error try after some time',success:false})
    }  
    
})



app.delete("/delete/:id",verifyJWTtoken, async(req,resp)=>{
    const db=await connection();
    const id=req.params.id
    const collection=db.collection(collectionName);       
    const result=await collection.deleteOne({_id:new ObjectId(id)})
    if(result){
        resp.send({message: 'task deleted',success:true,result})  
    }
    else{
        resp.send({message:'error try after sometime',success:false})  
    }
})
  

app.delete("/delete-multiple",verifyJWTtoken, async(req,resp)=>{
    const db=await connection();
    const ids=req.body;
    const deleteTaskIds=ids.map((item)=>new ObjectId(item))
    console.log(ids);
    
    const collection=db.collection(collectionName);          
    const result=await collection.deleteMany({_id:{$in:deleteTaskIds}})
    if(result){
        resp.send({message:'task deleted',success:result})             
    }
    else{
        resp.send({message:'error try after sometime',success:false})  
    }
})


app.post("/signup", async(req,resp)=>{

    const userData=req.body;
    if(userData.email && userData.password){
        const db=await connection()
        const collection=db.collection('users');
        const result=await collection.insertOne(userData);
        if(result){
            jwt.sign(userData,'google',{expiresIn:'5d'},(error,token)=>{
                resp.send({
                    success:true,
                    msg:'signup done',
                    token
                })                       
            })
        }

    }  else{
        resp.send({
            success:false,
            msg:'signup failed',
            
            
        })     
    }
    

})


 app.post("/login",async (req,resp)=>{
    const userData=req.body
    if(userData.email && userData.password){                                                         
        const db=await connection()
        const collection=db.collection('users');
        const result=await collection.findOne({email:userData.email,password:userData.password})
        if(result){
            jwt.sign(userData,'google',{expiresIn:'5d'},(error,token)=>{                                               
                resp.send({
                    success:true,
                    msg:'signup done',                          
                    token 
                })
            })
        }  else{
            resp.send({
                success:false,
                msg:'user not found',
            })
        }
        
    }   else{
        resp.send({
            success:false,
            msg:'login not done',
        })
    }

})



 function verifyJWTtoken(req,resp,next){
    // console.log('verifyJWTtoken',req.cookies['token']);
      const token=req.cookies['token'];
      jwt.verify(token,'google',(error,decoded)=>{
        if(error){
            return resp.send({
                msg:'invalid token',        
                success:false                    
            })
        }
        console.log(decoded); 
        next()
        
      })
      
    
   }







app.listen(3200)