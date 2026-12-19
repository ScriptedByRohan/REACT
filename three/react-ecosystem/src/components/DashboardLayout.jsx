import { Outlet ,  NavLink} from "react-router-dom";
function DashboardLayout(){
    return (
        <div style={{display: "flex", gap : "30px", backgroundColor:"purple"}}>
            <aside>
                <h2>Dashboard</h2>
                <nav style={{display:"flex", gap:"10px" , flexDirection : "column" , backgroundColor : "yellow"}}>
                    <NavLink to="/dashboard" end>Overview</NavLink>
                    <NavLink to="/dashboard/tasks">Tasks
                    </NavLink> 
                    {/* these two navlink doesnot decide what ontent appears thats why we added the index route 
                     */}
                </nav>
            </aside>

            <main style={{
                backgroundColor: "red",
                flex: 1,
                minHeight: "100px",
                padding: "20px"
            }}>
                <Outlet />
            </main>
        </div>
    )
}
export default DashboardLayout