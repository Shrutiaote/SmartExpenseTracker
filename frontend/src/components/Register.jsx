
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [gender, setGender] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");


    async function handleRegister(e) {

        e.preventDefault();

        setMessage("");
        setError("");

        try {

            const response = await axios.post(
                "http://localhost:8080/api/users/register",
                {
                    firstName,
                    lastName,
                    email,
                    password,
                    phone,
                    gender,
                    dateOfBirth
                }
            );

            setMessage(response.data.message);

            setTimeout(() => {

                navigate("/");

            }, 1500);

        } catch (error) {

            console.log(error);

            setError(
                error.response?.data?.message ||
                "Registration failed"
            );

        }

    }


    return (

        <div className="container mt-5 mb-5">

            <div className="row justify-content-center">

                <div className="col-md-8 col-lg-7">

                    <div className="card shadow border-0">

                        <div className="card-body p-4 p-md-5">


                            <h2 className="text-center fw-bold mb-2">
                                Create Account
                            </h2>

                            <p className="text-center text-muted mb-4">
                                Start managing your expenses smarter
                            </p>


                            <form onSubmit={handleRegister}>


                                {/* First Name and Last Name */}

                                <div className="row">

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label fw-semibold">
                                            First Name
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter first name"
                                            value={firstName}
                                            onChange={(e) =>
                                                setFirstName(e.target.value)
                                            }
                                            required
                                        />

                                    </div>


                                    <div className="col-md-6 mb-3">

                                        <label className="form-label fw-semibold">
                                            Last Name
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter last name"
                                            value={lastName}
                                            onChange={(e) =>
                                                setLastName(e.target.value)
                                            }
                                            required
                                        />

                                    </div>

                                </div>


                                {/* Email */}

                                <div className="mb-3">

                                    <label className="form-label fw-semibold">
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


                                {/* Password */}

                                <div className="mb-3">

                                    <label className="form-label fw-semibold">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Create a password"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        required
                                    />

                                </div>


                                {/* Phone */}

                                <div className="mb-3">

                                    <label className="form-label fw-semibold">
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        className="form-control"
                                        placeholder="Enter phone number"
                                        value={phone}
                                        onChange={(e) =>
                                            setPhone(e.target.value)
                                        }
                                        required
                                    />

                                </div>


                                {/* Gender and Date of Birth */}

                                <div className="row">

                                    <div className="col-md-6 mb-3">

                                        <label className="form-label fw-semibold">
                                            Gender
                                        </label>

                                        <select
                                            className="form-select"
                                            value={gender}
                                            onChange={(e) =>
                                                setGender(e.target.value)
                                            }
                                            required
                                        >

                                            <option value="">
                                                Select Gender
                                            </option>

                                            <option value="Male">
                                                Male
                                            </option>

                                            <option value="Female">
                                                Female
                                            </option>

                                            <option value="Other">
                                                Other
                                            </option>

                                        </select>

                                    </div>


                                    <div className="col-md-6 mb-3">

                                        <label className="form-label fw-semibold">
                                            Date of Birth
                                        </label>

                                        <input
                                            type="date"
                                            className="form-control"
                                            value={dateOfBirth}
                                            onChange={(e) =>
                                                setDateOfBirth(e.target.value)
                                            }
                                            required
                                        />

                                    </div>

                                </div>


                                {/* Register Button */}

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 mt-3"
                                >
                                    Create Account
                                </button>


                                {/* Success Message */}

                                {
                                    message && (

                                        <div className="alert alert-success text-center mt-3">

                                            {message}

                                        </div>

                                    )
                                }


                                {/* Error Message */}

                                {
                                    error && (

                                        <div className="alert alert-danger text-center mt-3">

                                            {error}

                                        </div>

                                    )
                                }

                            </form>


                            <p className="text-center mt-4 mb-0">

                                Already have an account?{" "}

                                <Link
                                    to="/"
                                    className="fw-semibold text-decoration-none"
                                >
                                    Login
                                </Link>

                            </p>


                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Register;

