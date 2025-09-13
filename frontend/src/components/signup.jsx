import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Signup(){

    
    const [userData,setUserData]=useState()
    const navigate=useNavigate();



    useEffect(()=>{
      if(localStorage.getItem('login')){           
        navigate('/')                                
      }                                       
    })

    const handleSignUp= async()=>{   

      console.log(userData);
      let result=await fetch('http://localhost:3200/signup',{
        method:'Post',
        body:JSON.stringify(userData),                                       
        headers:{
          'Content-Type':'Application/json'     
        }
      })
      result=await result.json()  
      if(result.success){
        console.log(result);
        document.cookie="token="+result.token                         
        localStorage.setItem('login',userData.email)  
        navigate('/')
        
      }
      else{
        alert("try after sometime")  
      }
      


    }

    return(
           <div className="container">
            <h1>SignUp</h1>   

            <label >Name</label>
            <input onChange={(event)=>setUserData({...userData,name:event.target.value})}
            type="text" name="name" placeholder="enter user name" />  

            <label htmlFor="">Email</label>
            <input onChange={(event)=>setUserData({...userData,email:event.target.value})}
            type="text" name="email" placeholder="enter user email" />

            <label >Password</label>
            <input onChange={(event)=>setUserData({...userData,password:event.target.value})}
              type="password" name="password" placeholder="enter user password" />

            <button  onClick={ handleSignUp}  className="submit" >Sign up</button>
            <Link className='link' to='/login'>Login</Link>    
           </div>
    )
}


export default Signup