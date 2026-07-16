import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    async function handleSubmit(e) {

    e.preventDefault();

    try{

        const response = await axios.post(
        "http://localhost:8080/api/users/login",
        {
            email: email,
            password: password
        }
    );

    setMessage(response.data);

    // Save logged-in user information
    localStorage.setItem("userId", response.data.userId);
    localStorage.setItem("firstName", response.data.firstName);
    localStorage.setItem("email", response.data.email);
    localStorage.setItem("role", response.data.role);

    navigate("/dashboard");

    } catch (error) {
         setMessage("Invalid Email or Password");
    }     

}

    return (
        <>
            <h2>Smart Expense Tracker</h2>
<div className="container mt-5">

    <div className="card">

        <div className="card-body">
            <form onSubmit={handleSubmit}>

                <div>
                    <label>Email</label>
                    <br />
                    <input
                     className="form-control"
                    className="form-control"
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <br />

                <div>
                    <label>Password</label>
                    <br />
                    <input
                     className="form-control"
                    className="form-control"
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <br />

                <button className="btn btn-primary" type="submit">
                    Login
                </button>

                <br />
<br />

  

<button
className="btn btn-primary"
    type="button"
    onClick={() => navigate("/register")}
>
    Create New Account
</button>

                <p>{message}</p>

            </form>
            </div>

    </div>

</div>

        </>
    );



}

export default Login;