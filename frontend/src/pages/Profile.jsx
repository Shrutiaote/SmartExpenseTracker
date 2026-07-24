import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Profile() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [editing, setEditing] = useState(false);

    const userId = localStorage.getItem("userId");

    async function loadProfile() {

        try {

            const response = await axios.get(
                `http://localhost:8080/api/profile/${userId}`
            );

            setProfile(response.data);

        } catch (error) {

            console.log("Failed to load profile", error);

        }

    }

    useEffect(() => {

        loadProfile();

    }, []);

    function handleChange(e) {

        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });

    }

    async function updateProfile(e) {

        e.preventDefault();

        try {

            const response = await axios.put(
                `http://localhost:8080/api/profile/${userId}`,
                {
                    firstName: profile.firstName,
                    lastName: profile.lastName,
                    phone: profile.phone,
                    gender: profile.gender,
                    dateOfBirth: profile.dateOfBirth,
                   
                }
            );

            setProfile(response.data);

            setEditing(false);

            // Update first name in localStorage
            localStorage.setItem(
                "firstName",
                response.data.firstName
            );

            alert("Profile Updated Successfully");

        } catch (error) {

            console.log("Failed to update profile", error);

            alert("Failed to update profile");

        }

    }

    if (!profile) {

        return (
            <h3 className="text-center mt-5">
                Loading Profile...
            </h3>
        );

    }

    return (

        <>

            <Navbar />

            <div className="container mt-4">

                <h2 className="text-center">
                    👤 My Profile
                </h2>

                <hr />

                <div
                    className="card mx-auto shadow"
                    style={{ maxWidth: "600px" }}
                >

                    <div className="card-body">

                        {

                            editing ?

                            (

                                <form onSubmit={updateProfile}>

                                    <div className="mb-3">

                                        <label>
                                            First Name
                                        </label>

                                        <input
                                            type="text"
                                            name="firstName"
                                            className="form-control"
                                            value={profile.firstName || ""}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label>
                                            Last Name
                                        </label>

                                        <input
                                            type="text"
                                            name="lastName"
                                            className="form-control"
                                            value={profile.lastName || ""}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label>
                                            Email
                                        </label>

                                        <input
                                            type="email"
                                            className="form-control"
                                            value={profile.email || ""}
                                            disabled
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label>
                                            Phone
                                        </label>

                                        <input
                                            type="text"
                                            name="phone"
                                            className="form-control"
                                            value={profile.phone || ""}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label>
                                            Gender
                                        </label>

                                        <select
                                            name="gender"
                                            className="form-control"
                                            value={profile.gender || ""}
                                            onChange={handleChange}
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

                                    <div className="mb-3">

                                        <label>
                                            Date of Birth
                                        </label>

                                        <input
                                            type="date"
                                            name="dateOfBirth"
                                            className="form-control"
                                            value={profile.dateOfBirth || ""}
                                            onChange={handleChange}
                                        />

                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-success me-2"
                                    >
                                        Save Changes
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => {
                                            loadProfile();
                                            setEditing(false);
                                        }}
                                    >
                                        Cancel
                                    </button>

                                </form>

                            )

                            :

                            (

                                <>

                                    <h4 className="text-center mb-4">

                                        {profile.firstName}{" "}
                                        {profile.lastName}

                                    </h4>

                                    <p>
                                        <strong>User ID:</strong>{" "}
                                        {profile.userId}
                                    </p>

                                    <p>
                                        <strong>Email:</strong>{" "}
                                        {profile.email}
                                    </p>

                                    <p>
                                        <strong>Phone:</strong>{" "}
                                        {profile.phone || "Not Provided"}
                                    </p>

                                    <p>
                                        <strong>Gender:</strong>{" "}
                                        {profile.gender || "Not Provided"}
                                    </p>

                                    <p>
                                        <strong>Date of Birth:</strong>{" "}
                                        {profile.dateOfBirth || "Not Provided"}
                                    </p>


                                    <div className="text-center mt-4">

                                        <button
                                            className="btn btn-primary"
                                            onClick={() =>
                                                setEditing(true)
                                            }
                                        >
                                            ✏️ Edit Profile
                                        </button>

                                        <button className="btn btn-warning ms-2" onClick={() => navigate("/change-password")}>🔐 Change Password</button>

                                    </div>

                                </>

                            )

                        }

                    </div>

                </div>

            </div>

        </>

    );

}

export default Profile;