import {Navigate, Outlet} from "react-router-dom";
import useAuth from "../components/Auth"
function ProtectedRoute({isAuthenticatd}){
    if(!isAuthenticatd){
        return <Navigate to = "/login" replace/>;
    }
    return <Outlet />;
}
export default ProtectedRoute;

//nsvigate redirect to the user
//outlet renders the child route
//isAuthenticated tells us whether the user is logged in 