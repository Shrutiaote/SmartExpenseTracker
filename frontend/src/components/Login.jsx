
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    async function handleLogin(e) {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:8080/api/users/login",
                {
                    email,
                    password
                }
            );

            const user = response.data;

            localStorage.setItem("userId", user.userId);
            localStorage.setItem("firstName", user.firstName);
            localStorage.setItem("email", user.email);
            localStorage.setItem("role", user.role);

            navigate("/dashboard");

        } catch (error) {

            console.log(error);

            setMessage("Invalid email or password");

        }

    }

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-body p-4">

                            <h2 className="text-center mb-4">
                                Login
                            </h2>

                            <form onSubmit={handleLogin}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }
                                        required
                                    />

                                </div>


                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        required
                                    />

                                </div>


                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                >
                                    Login
                                </button>


                                {
                                    message && (

                                        <p className="text-danger text-center mt-3">
                                            {message}
                                        </p>

                                    )
                                }

                            </form>


                            <p className="text-center mt-3">

                                Don't have an account?{" "}

                                <Link to="/register">
                                    Register
                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;

