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

        <div className="container mt-4">

            <h2>Add Expense</h2>
            <div className="container mt-5">

    <div className="card">

        <div className="card-body">

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Amount</label><br />

                    <input
                    className="form-control"
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />

                </div>

                <br />

                <div>

                    <label>Category</label><br />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >

                        <option value="">Select Category</option>
                        <option value="Food">Food</option>
                        <option value="Travel">Travel</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Bills">Bills</option>
                        <option value="Medical">Medical</option>
                        <option value="Others">Others</option>

                    </select>

                </div>

                <br />

                <div>

                    <label>Description</label><br />

                    <input
                    className="form-control"
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                </div>

                <br />

                <div>

                    <label>Expense Date</label><br />

                    <input
                    className="form-control"
                        type="date"
                        value={expenseDate}
                        onChange={(e) => setExpenseDate(e.target.value)}
                    />

                </div>

                <br />

                <button type="submit" className="btn btn-primary">

                    Add Expense

                </button>

                <button
                className="btn btn-primary"
                    type="button"
                    onClick={() => navigate("/expenses")}
                    style={{ marginLeft: "10px" }}
                >
                    Cancel
                </button>

                <br /><br />

                <p>{message}</p>

            </form>
       </div>

       </div>

    </div>

</div>

        </>

    );

}

export default AddExpense;