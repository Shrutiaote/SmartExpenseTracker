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
                    dateOfBirth: profile.dateOfBirth
                }
            );

            setProfile(response.data);

            setEditing(false);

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

            <>

                <Navbar />

                <div className="text-center mt-5">

                    <div
                        className="spinner-border text-primary"
                        role="status"
                    >
                    </div>

                    <p className="mt-3 text-muted">
                        Loading Profile...
                    </p>

                </div>

            </>

        );

    }

    return (

        <>

            <Navbar />

            <div className="container mt-5 mb-5">

                {/* Header */}

                <div className="text-center mb-4">

                    <div
                        className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                        style={{
                            width: "90px",
                            height: "90px",
                            fontSize: "40px"
                        }}
                    >
                        👤
                    </div>

                    <h2 className="fw-bold">
                        My Profile
                    </h2>

                    <p className="text-muted">
                        Manage your personal information
                    </p>

                </div>


                {/* Profile Card */}

                <div className="row justify-content-center">

                    <div className="col-md-8 col-lg-6">

                        <div className="card shadow-sm border-0">

                            <div className="card-body p-4">

                                {

                                    editing

                                        ?

                                        (

                                            <form onSubmit={updateProfile}>

                                                <h5 className="fw-bold mb-4">
                                                    ✏️ Edit Profile
                                                </h5>


                                                {/* First Name */}

                                                <div className="mb-3">

                                                    <label className="form-label fw-semibold">
                                                        First Name
                                                    </label>

                                                    <input
                                                        type="text"
                                                        name="firstName"
                                                        className="form-control"
                                                        value={profile.firstName || ""}
                                                        onChange={handleChange}
                                                        required
                                                    />

                                                </div>


                                                {/* Last Name */}

                                                <div className="mb-3">

                                                    <label className="form-label fw-semibold">
                                                        Last Name
                                                    </label>

                                                    <input
                                                        type="text"
                                                        name="lastName"
                                                        className="form-control"
                                                        value={profile.lastName || ""}
                                                        onChange={handleChange}
                                                        required
                                                    />

                                                </div>


                                                {/* Email */}

                                                <div className="mb-3">

                                                    <label className="form-label fw-semibold">
                                                        📧 Email
                                                    </label>

                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        value={profile.email || ""}
                                                        disabled
                                                    />

                                                    <small className="text-muted">
                                                        Email cannot be changed
                                                    </small>

                                                </div>


                                                {/* Phone */}

                                                <div className="mb-3">

                                                    <label className="form-label fw-semibold">
                                                        📱 Phone
                                                    </label>

                                                    <input
                                                        type="text"
                                                        name="phone"
                                                        className="form-control"
                                                        value={profile.phone || ""}
                                                        onChange={handleChange}
                                                    />

                                                </div>


                                                {/* Gender */}

                                                <div className="mb-3">

                                                    <label className="form-label fw-semibold">
                                                        ⚧ Gender
                                                    </label>

                                                    <select
                                                        name="gender"
                                                        className="form-select"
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


                                                {/* Date of Birth */}

                                                <div className="mb-4">

                                                    <label className="form-label fw-semibold">
                                                        🎂 Date of Birth
                                                    </label>

                                                    <input
                                                        type="date"
                                                        name="dateOfBirth"
                                                        className="form-control"
                                                        value={profile.dateOfBirth || ""}
                                                        onChange={handleChange}
                                                    />

                                                </div>


                                                {/* Buttons */}

                                                <div className="d-flex gap-2">

                                                    <button
                                                        type="submit"
                                                        className="btn btn-success flex-grow-1"
                                                    >
                                                        💾 Save Changes
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-secondary"
                                                        onClick={() => {

                                                            loadProfile();
                                                            setEditing(false);

                                                        }}
                                                    >
                                                        Cancel
                                                    </button>

                                                </div>

                                            </form>

                                        )

                                        :

                                        (

                                            <>

                                                {/* Name */}

                                                <div className="text-center mb-4">

                                                    <h4 className="fw-bold">

                                                        {profile.firstName}{" "}
                                                        {profile.lastName}

                                                    </h4>

                                                    <span className="badge bg-primary">
                                                        Smart Expense Tracker User
                                                    </span>

                                                </div>


                                                {/* Information */}

                                                <div className="list-group mb-4">

                                                    <div className="list-group-item d-flex justify-content-between">

                                                        <strong>
                                                            🆔 User ID
                                                        </strong>

                                                        <span>
                                                            {profile.userId}
                                                        </span>

                                                    </div>


                                                    <div className="list-group-item d-flex justify-content-between">

                                                        <strong>
                                                            📧 Email
                                                        </strong>

                                                        <span>
                                                            {profile.email}
                                                        </span>

                                                    </div>


                                                    <div className="list-group-item d-flex justify-content-between">

                                                        <strong>
                                                            📱 Phone
                                                        </strong>

                                                        <span>
                                                            {profile.phone || "Not Provided"}
                                                        </span>

                                                    </div>


                                                    <div className="list-group-item d-flex justify-content-between">

                                                        <strong>
                                                            ⚧ Gender
                                                        </strong>

                                                        <span>
                                                            {profile.gender || "Not Provided"}
                                                        </span>

                                                    </div>


                                                    <div className="list-group-item d-flex justify-content-between">

                                                        <strong>
                                                            🎂 Date of Birth
                                                        </strong>

                                                        <span>
                                                            {profile.dateOfBirth || "Not Provided"}
                                                        </span>

                                                    </div>

                                                </div>


                                                {/* Buttons */}

                                                <div className="d-flex justify-content-center gap-2 flex-wrap">

                                                    <button
                                                        className="btn btn-primary"
                                                        onClick={() =>
                                                            setEditing(true)
                                                        }
                                                    >
                                                        ✏️ Edit Profile
                                                    </button>

                                                    <button
                                                        className="btn btn-warning"
                                                        onClick={() =>
                                                            navigate(
                                                                "/change-password"
                                                            )
                                                        }
                                                    >
                                                        🔐 Change Password
                                                    </button>

                                                </div>

                                            </>

                                        )

                                }

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>

    );

}

export default Profile;