import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Login(){

    const [userData,setUserData]=useState()
    const navigate=useNavigate()


    useEffect(()=>{
        if(localStorage.getItem('login')){
           navigate('/')            
        }
    })

    const handleLogin=async()=>{
        console.log(userData);
        let result=await fetch('http://localhost:3200/login',{
             
            method:'post',
            body:JSON.stringify(userData),
            headers:{
                'Content-Type':'application/json'          
            }
        })
        result=await result.json()
        if(result.success){
            console.log(result);
            document.cookie="token="+result.token 
            localStorage.setItem('login',userData.email)
            window.dispatchEvent(new Event('localStorage-change'))  
            navigate('/')              
            
        }else{
            alert("try after some time")
        }
        
    }
    return(
        <div className="container">
            <h1>Login</h1>
            <label>Email</label>
            <input  onChange={(event)=>setUserData({...userData,email:event.target.value})} 
             type="text" name="email" placeholder="enter user email" />

            <label htmlFor="">Password</label>
            <input  onChange={(event)=>setUserData({...userData,password:event.target.value})}     
             type="password"  name="password" placeholder="enter user password" />

            <button onClick={handleLogin} className="submit">Login</button>
            <Link  className='link' to="/signup" >Signup</Link> 
        </div>


    )
}


export default Login