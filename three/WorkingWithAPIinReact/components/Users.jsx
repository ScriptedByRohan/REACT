import { useEffect , useState } from "react";
function Users(){
    const[users,setUsers] = useState([]); //initially array because api returns mutiple users we want to display all of them
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState(""); 
    // useEffect(() => {
        //     fetch("https://jsonplaceholder.typicode.com/users") //send the http request to the given API
        //     .then(response => response.json())
        //     .then(data =>{ setUsers(data);})
        //     .catch(error => {
            //         console.log(error);
            //     });
            // }, []);

    async function fetchUsers(){
        try{
            setLoading(true);
            setError("");
            const response = await fetch("https://jsonplaceholder.typicode.com/users");

            if(!response.ok){
                throw new Error("Failed to fetch users");
            }

            const data = await response.json();

            setUsers(data);
        }catch(error){
            setError(false);
        }finally{
            setLoading(false);
        }
    }
    useEffect(()=>{
        fetchUsers();
    },[]);

    if(loading){
        return <h2>Loading users...</h2>;
    }
    if(error){
        return <h2>Error : {error}</h2>;
    }

    return(
        <div>
            <h2>Users List</h2>
            {users.map(user => (
                <div key={user.id}>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    );
}
export default Users;