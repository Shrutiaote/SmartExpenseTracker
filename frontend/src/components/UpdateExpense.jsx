import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

function UpdateExpense() {

    const navigate = useNavigate();
    const { expenseId } = useParams();

    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [expenseDate, setExpenseDate] = useState("");
    const [message, setMessage] = useState("");

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const response = await axios.put(
                `http://localhost:8080/api/expenses/${expenseId}`,
                {
                    amount,
                    category,
                    description,
                    expenseDate
                }
            );

            alert("Expense Updated Successfully");

            navigate("/expenses");

        } catch (error) {

            console.log(error);
            setMessage("Failed to Update Expense");

        }

    }

    async function loadExpense() {

    try {

        const response = await axios.get(
            `http://localhost:8080/api/expenses/${expenseId}`
        );

        setAmount(response.data.amount);
        setCategory(response.data.category);
        setDescription(response.data.description);
        setExpenseDate(response.data.expenseDate);

    } catch (error) {

        console.log(error);

    }

}

useEffect(() => {

    loadExpense();

}, [expenseId]);

    return (

        <>
            <h2>Update Expense</h2>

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

                <button className="btn btn-primary" type="submit">
                    Update Expense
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
           
           
        </>

    );

}

export default UpdateExpense;