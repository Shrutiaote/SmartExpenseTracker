import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";

function AddExpense() {

    const navigate = useNavigate();

    const userId = localStorage.getItem("userId");

    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [expenseDate, setExpenseDate] = useState("");

    const [message, setMessage] = useState("");

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:8080/api/expenses",
                {
                    userId: userId,
                    amount: amount,
                    category: category,
                    description: description,
                    expenseDate: expenseDate
                }
            );

            setMessage(response.data.message);

            alert("Expense Added Successfully");

            navigate("/expenses");

        } catch (error) {

            console.log(error);

            setMessage("Failed to Add Expense");

        }

    }

    return (

        <>

            <Navbar />

            <div className="container mt-5 mb-5">

                {/* Page Heading */}

                <div className="text-center mb-4">

                    <h2 className="fw-bold">
                        ➕ Add New Expense
                    </h2>

                    <p className="text-muted">
                        Record your spending and keep track of your finances
                    </p>

                </div>


                {/* Form Card */}

                <div className="row justify-content-center">

                    <div className="col-md-8 col-lg-6">

                        <div className="card shadow-sm border-0">

                            <div className="card-body p-4">

                                <form onSubmit={handleSubmit}>

                                    {/* Amount */}

                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            💰 Amount
                                        </label>

                                        <div className="input-group">

                                            <span className="input-group-text">
                                                ₹
                                            </span>

                                            <input
                                                type="number"
                                                className="form-control"
                                                placeholder="Enter amount"
                                                min="1"
                                                value={amount}
                                                onChange={(e) =>
                                                    setAmount(e.target.value)
                                                }
                                                required
                                            />

                                        </div>

                                    </div>


                                    {/* Category */}

                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            🏷️ Category
                                        </label>

                                        <select
                                            className="form-select"
                                            value={category}
                                            onChange={(e) =>
                                                setCategory(e.target.value)
                                            }
                                            required
                                        >

                                            <option value="">
                                                Select Category
                                            </option>

                                            <option value="Food">
                                                🍔 Food
                                            </option>

                                            <option value="Travel">
                                                🚗 Travel
                                            </option>

                                            <option value="Shopping">
                                                🛍️ Shopping
                                            </option>

                                            <option value="Bills">
                                                🧾 Bills
                                            </option>

                                            <option value="Medical">
                                                💊 Medical
                                            </option>

                                            <option value="Others">
                                                📦 Others
                                            </option>

                                        </select>

                                    </div>


                                    {/* Description */}

                                    <div className="mb-3">

                                        <label className="form-label fw-semibold">
                                            📝 Description
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="What did you spend on?"
                                            value={description}
                                            onChange={(e) =>
                                                setDescription(e.target.value)
                                            }
                                            required
                                        />

                                    </div>


                                    {/* Date */}

                                    <div className="mb-4">

                                        <label className="form-label fw-semibold">
                                            📅 Expense Date
                                        </label>

                                        <input
                                            type="date"
                                            className="form-control"
                                            value={expenseDate}
                                            onChange={(e) =>
                                                setExpenseDate(e.target.value)
                                            }
                                            required
                                        />

                                    </div>


                                    {/* Buttons */}

                                    <div className="d-flex gap-2">

                                        <button
                                            type="submit"
                                            className="btn btn-primary flex-grow-1"
                                        >
                                            ➕ Add Expense
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() =>
                                                navigate("/expenses")
                                            }
                                        >
                                            Cancel
                                        </button>

                                    </div>


                                    {/* Message */}

                                    {
                                        message && (

                                            <div className="alert alert-info mt-3 mb-0">

                                                {message}

                                            </div>

                                        )
                                    }

                                </form>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>

    );

}

export default AddExpense;