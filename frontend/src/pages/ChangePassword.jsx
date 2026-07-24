import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function ChangePassword() {

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const userId = localStorage.getItem("userId");

    async function changePassword(e) {

        e.preventDefault();

        if (newPassword !== confirmPassword) {

            alert("New Password and Confirm Password do not match");
            return;

        }

        try {

            await axios.put(
                `http://localhost:8080/api/profile/${userId}/change-password`,
                {
                    currentPassword: currentPassword,
                    newPassword: newPassword
                }
            );

            alert("Password Changed Successfully");

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

        } catch (error) {

            console.log("Failed to change password", error);

            alert(
                error.response?.data ||
                "Failed to change password"
            );

        }

    }

    return (

        <>

            <Navbar />

            <div className="container mt-4">

                <h2 className="text-center">
                    🔐 Change Password
                </h2>

                <hr />

                <div
                    className="card mx-auto shadow"
                    style={{ maxWidth: "500px" }}
                >

                    <div className="card-body">

                        <form onSubmit={changePassword}>

                            <div className="mb-3">

                                <label>
                                    Current Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    value={currentPassword}
                                    onChange={(e) =>
                                        setCurrentPassword(
                                            e.target.value
                                        )
                                    }
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label>
                                    New Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    value={newPassword}
                                    onChange={(e) =>
                                        setNewPassword(
                                            e.target.value
                                        )
                                    }
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label>
                                    Confirm New Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(
                                            e.target.value
                                        )
                                    }
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                            >
                                Change Password
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </>

    );

}

export default ChangePassword;