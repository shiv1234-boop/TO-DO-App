  import { useState } from 'react'
import '../style/addTask.css'
import { useNavigate } from 'react-router-dom';



function AddTask(){
    const navigate=useNavigate()
    const [taskData,setTaskData]=useState();
   async function handleAddTask(){ 
      
        console.log(taskData);
        let result= await fetch("http://localhost:3200/add-task",{
            
            method:'post',                      
            body:JSON.stringify(taskData),                                
            credentials:'include',       
            headers:{
                "Content-Type":'application/json'    
            }
        })     

        result=await result.json()
        if(result.success){
          navigate("/")
            console.log("new task added");    
            
        }
        else{
          alert("try after some time")  
        }
    }



    return(
             
       <div className="container">   
        <h1>Add new Task</h1>
            
            <label htmlFor="">Title</label>
            <input  type="text" onChange={(event)=>setTaskData({...taskData,title:event.target.value})} name="title" placeholder="enter task title" />
            <label htmlFor="">Description</label>
            <textarea rows={4} onChange={(event)=>setTaskData({...taskData,description:event.target.value})}  name="description" placeholder="enter task description"></textarea>
            <button  onClick={handleAddTask} className="submit"> Add new task</button>
                
       </div>
    )
}

export default AddTask  