import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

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

    async function handleSubmit(e) {

        e.preventDefault();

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

            alert("Registration Successful");

            navigate("/");

        } catch (error) {

    console.log(error);

    if (error.response) {
        console.log(error.response.data);
        console.log(error.response.status);

        setMessage(JSON.stringify(error.response.data));
    } else {
        console.log(error.message);
        setMessage(error.message);
    }

}

    }

    return (

        <>
            <h2>Smart Expense Tracker</h2>

            <h3>Register</h3>
            <div className="container mt-5">

    <div className="card">

        <div className="card-body">

            <form onSubmit={handleSubmit}>

                <div>
                    <label>First Name</label><br />
                    <input
                    className="form-control"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Enter First Name"
                    />
                </div>

                <br />

                <div>
                    <label>Last Name</label><br />
                    <input
                    className="form-control"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Enter Last Name"
                    />
                </div>

                <br />

                <div>
                    <label>Email</label><br />
                    <input
                    className="form-control"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter Email"
                    />
                </div>

                <br />

                <div>
                    <label>Password</label><br />
                    <input
                    className="form-control"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter Password"
                    />
                </div>

                <br />

                <div>
                    <label>Phone</label><br />
                    <input
                    className="form-control"
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter Phone Number"
                    />
                </div>

                <br />

                <div>
                    <label>Gender</label><br />

                    <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>

                </div>

                <br />

                <div>
                    <label>Date of Birth</label><br />

                    <input
                    className="form-control"
                        type="date"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                    />

                </div>

                <br />

                <button 
                className="btn btn-primary"
                type="submit">
                    Register
                </button>

                <button 
                    className="btn btn-primary"
                    type="button"
                    onClick={() => navigate("/")}
                    style={{ marginLeft: "10px" }}
                >
                    Back to Login
                </button>

                <br />
                <br />

                <p>{message}</p>

            </form>

            </div>

    </div>

</div>

        </>

    );

}

export default Register;
