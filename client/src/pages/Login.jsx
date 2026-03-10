import { useState } from "react";
import { useNavigate } from 'react-router-dom';

const Login = () =>
{
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('/auth/login', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username, password })
            });

            if (response.ok) {
                navigate('/prices');
                console.log("Logged in!");
            } else {
                console.log("User does not exist!");
            }
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <>
            <p>Hello World at Login</p>
            <form onSubmit={handleSubmit}>
                <label>
                    Enter username:
                    <input type="text" value={username} onChange={(e) => {setUsername(e.target.value)}}/>
                </label>

                <label>
                    Enter password:
                    <input type="password" value={password} onChange={(e) => {setPassword(e.target.value)}}/>
                </label>

                <input type="submit" value="submit" />
            </form>
        </>
    )
}

export default Login;