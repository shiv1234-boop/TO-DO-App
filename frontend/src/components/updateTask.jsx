import { useEffect, useState } from "react";
 import { useNavigate, useParams } from "react-router-dom";
import '../style/addTask.css';




function UpdateTask(){
             
   const [taskData,setTaskData]=useState();
  const navigate=useNavigate() 
  const {id}=useParams()
  console.log(id);

  useEffect(()=>{
    getTask(id)
  },[])

  
  const getTask=async(id)=>{
     let task=await fetch('http://localhost:3200/task/'+id);
     task=await task.json();
    console.log(task);
    
     if(task.result){
   setTaskData(task.result)


     }
  }

  const updateTask=async()=>{

    console.log("function called",taskData);
    let task=await fetch('http://localhost:3200/update-task', 
      
    {
        credentials:'include',
      method:'PUT',
      body:JSON.stringify(taskData),
      headers:{
        'Content-Type':'application/json'      
      }   
 
    })
    task=await task.json()
        if(task){
          navigate('/') 
        }    
  }
  


    return(

        <div className="container"> 
            <h1>Update task</h1>

            <label>Title</label>
            <input value={taskData?.title} onChange={(e)=>setTaskData({...taskData,title:e.target.value})} type="text"  name="title"  placeholder="update title" />
            <label>Description</label>
            <textarea  value={taskData?.description} onChange={(e)=>setTaskData({...taskData,description:e.target.value})} name="description"  placeholder="update description"></textarea>
            <button className="submit" onClick={updateTask} >Update Task</button>             

        </div>
    )
}


export default UpdateTask;