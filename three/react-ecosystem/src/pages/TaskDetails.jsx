import { useParams, useNavigate } from "react-router-dom";  
function TaskDetails(){
    const {id} = useParams();
    const navigate = useNavigate();
    return (
        <div>
            <h1>Task Details</h1>
            <p>Task ID : {id}</p>
            <button onClick={() => navigate(-1)}>
                Go back
            </button>
        </div>
    )
}
export default TaskDetails;