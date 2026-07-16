import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ExpenseList() {

    const [expenses, setExpenses] = useState([]);
    const navigate = useNavigate();

    async function loadExpenses() {

        try {

           const userId = localStorage.getItem("userId");

           const response = await axios.get(
           `http://localhost:8080/api/expenses/user/${userId}`
);
            setExpenses(response.data);

        } catch (error) {

            console.log(error);
            console.log("Failed to load expenses");

        }

    }

    useEffect(() => {

        loadExpenses();

    }, []);

    async function deleteExpense(expenseId) {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        await axios.delete(
            `http://localhost:8080/api/expenses/${expenseId}`
        );

        alert("Expense Deleted Successfully");

        loadExpenses();

    } catch (error) {

        console.log(error);
        alert("Failed to Delete Expense");

    }

}


    return (

        <>
        <button className="btn btn-primary" onClick={() => navigate("/add-expense")}>
    Add Expense
</button>

<hr />
            <h2>Expense List</h2>

            <hr />

            {
                expenses.map((expense) => (

                    <div key={expense.expenseId}>

                        <h3>Description: {expense.description}</h3>

                        <p>Category: {expense.category}</p>

                        <p>Amount: ₹{expense.amount}</p>

                        <p>Date: {expense.expenseDate}</p>

                        <button className="btn btn-primary" onClick={() => navigate(`/update-expense/${expense.expenseId}`)}>Edit</button>

                        <button className="btn btn-primary" onClick={() => deleteExpense(expense.expenseId)}>Delete</button>


                        <hr />



                    </div>

                ))
            }

        </>

    );

}

export default ExpenseList;