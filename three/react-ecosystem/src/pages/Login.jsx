import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    function handleLogin() {
        login();
        navigate("/dashboard", { replace: true });
    }

    return (
        <div>
            <h1>Login Page</h1>
            <button onClick={handleLogin}>
                Login as Test User
            </button>
        </div>
    );
}

export default Login;