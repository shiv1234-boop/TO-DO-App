import { MongoClient } from "mongodb";


const url="mongodb://localhost:27017"
const dbName="node-project";
  export const collectionName="to-do2"
const client=new MongoClient(url)

 export  const connection=async ()=>{
    let connect=await client.connect();                                  
    return  connect.db(dbName)                   
 } 
