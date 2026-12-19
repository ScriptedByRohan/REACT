// import Users from "../components/Users";
// function App(){
//   return(
//     <div>
//       <h1>API Practice</h1>
//       <Users /> 
//     </div>
//   )
// }
// export default App;

// import { useEffect,useState } from "react";
// import { getUsers } from "../services/userAPI.JS";

// function Users(){
//   const[users, setUsers] = useState([]);
//   useEffect(() => {
//     async function loadUsers(){
//       try{
//         const data = await getUsers();
//         setUsers(data);
//       }catch(error){
//         console.log(error.message);
//       }
//     }
//     loadUsers();
//   }, [])

//   return(
//     <div>
//       {users.map(user => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//     </div>
//   );
// }

// export default Users;


import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";

// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";
// import Profile from "./pages/Profile";

function App() {

    // Temporary example.
    // Later we will get this from the backend.
    const isAuthenticated = false;

    return (
        <BrowserRouter>

            <Routes>

                {/* Public routes */}
                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                {/* Protected routes */}
                <Route element={
                    <ProtectedRoute
                        isAuthenticated={isAuthenticated}
                    />
                }>

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/profile"
                        element={<Profile />}
                    />

                </Route>

            </Routes>

        </BrowserRouter>
    );
}

export default App;