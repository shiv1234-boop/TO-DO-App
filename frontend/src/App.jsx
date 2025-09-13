import AddTask from "./components/addtask"
import List from "./components/List"
import NavBar from "./components/Navbar"
import { Route,Routes } from "react-router-dom"             
import UpdateTask from "./components/updateTask"
import Login from "./components/Login"
import Signup from "./components/signup"
import Protected from "./components/protected"


function App() {
  

  return (
    <>
              <NavBar/>
              <Routes>
                <Route path="/"  element={<Protected><List/></Protected>}/>
                <Route path="/add" element={<Protected><AddTask/></Protected>}/> 
                <Route path="/signup" element={<Signup/>}/> 
                <Route path="/login" element={<Login/>}/>

                <Route path='/update/:id' element={<UpdateTask/>}/>
              </Routes>         
          
    </>
  )
}

export default App
