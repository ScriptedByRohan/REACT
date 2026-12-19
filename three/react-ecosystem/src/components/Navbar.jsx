import { NavLink } from "react-router-dom";

function Navbar(){
    const getStyle = ({ isActive}) => ({
        color : isActive ? "red" : "white",
        fontWeight : isActive ? "bold" : "normal"
    });
    return(
        <nav style={{display : "flex", gap : "20px"}}>
            <NavLink to="/" end style={getStyle}>Home</NavLink> 
            {/* here to defines which link should Navlink route to  */}
            
            <NavLink to="/tasks" end style={getStyle}>Tasks</NavLink>
            
            <NavLink to="/dashboard" end style={getStyle}>Dashboard</NavLink>
            
            <NavLink to="/Login" end style={getStyle}>Login</NavLink>
        </nav>
    )
}
export default Navbar;