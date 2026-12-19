import{Routes , Route } from "react-router-dom";
import Home from "./pages/Home";
import Tasks from "./pages/Task";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TaskDetails from "./pages/TaskDetails";
import Navbar from "./components/Navbar";
import DashboardLayout from "./components/DashboardLayout";
import ProtectedRoute from "./components/PotectRoute";  

function App(){
  return(
    <>
    <Navbar />
    <Routes>
      <Route path = "/" element = {<Home />} />
      <Route path = "/tasks" element = {<Tasks />} />
      <Route path = "/login" element = {<Login />} />
      
      <Route element= {<ProtectedRoute/>}>

      <Route path = "/dashboard" element = 
      {<DashboardLayout />} >
      <Route index element = {<Dashboard/>}/> 
        {/* index defines the default content of the outlet when the parent route is opened directly */}
        <Route path="tasks" element = {<Tasks/>}/>
      </Route>
      </Route>
      <Route path = "/tasks/:id" element = {<TaskDetails/>} />
      <Route path = "*" element = {<h1>404 . Page Not Found</h1>} />
    </Routes>
    </>
  )
}
export default App;