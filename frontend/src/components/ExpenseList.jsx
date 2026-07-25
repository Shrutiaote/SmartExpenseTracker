import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function ExpenseList() {

    const [expenses, setExpenses] = useState([]);
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("");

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

    // Search and category filter
    const filteredExpenses = expenses.filter((expense) => {

        const matchesSearch =
            expense.description
                ?.toLowerCase()
                .includes(search.toLowerCase()) ||

            expense.category
                ?.toLowerCase()
                .includes(search.toLowerCase());

        const matchesCategory =
            categoryFilter === "" ||
            expense.category === categoryFilter;

        return matchesSearch && matchesCategory;

    });

    // Get unique categories
    const categories = [
        ...new Set(
            expenses.map((expense) => expense.category)
        )
    ];

    return (

        <>

            <Navbar />

            <div className="container mt-4">

                {/* Header */}

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>

                        <h2 className="fw-bold">
                            💸 My Expenses
                        </h2>

                        <p className="text-muted">
                            Track and manage all your expenses
                        </p>

                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/add-expense")}
                    >
                        ➕ Add Expense
                    </button>

                </div>


                {/* Search and Filter */}

                <div className="card shadow-sm border-0 mb-4">

                    <div className="card-body">

                        <div className="row g-3">

                            {/* Search */}

                            <div className="col-md-8">

                                <label className="form-label fw-bold">
                                    🔍 Search Expenses
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search by description or category..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />

                            </div>


                            {/* Category */}

                            <div className="col-md-4">

                                <label className="form-label fw-bold">
                                    🏷️ Filter by Category
                                </label>

                                <select
                                    className="form-select"
                                    value={categoryFilter}
                                    onChange={(e) =>
                                        setCategoryFilter(e.target.value)
                                    }
                                >

                                    <option value="">
                                        All Categories
                                    </option>

                                    {
                                        categories.map((category) => (

                                            <option
                                                key={category}
                                                value={category}
                                            >
                                                {category}
                                            </option>

                                        ))
                                    }

                                </select>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Expense Count */}

                <div className="mb-3">

                    <span className="text-muted">
                        Showing {filteredExpenses.length} expense(s)
                    </span>

                </div>


                {/* Empty State */}

                {
                    filteredExpenses.length === 0 ? (

                        <div className="card shadow-sm border-0 text-center p-5">

                            <div className="display-4">
                                💸
                            </div>

                            <h4 className="mt-3">
                                No Expenses Found
                            </h4>

                            <p className="text-muted">
                                Try changing your search or add a new expense.
                            </p>

                            <button
                                className="btn btn-primary"
                                onClick={() =>
                                    navigate("/add-expense")
                                }
                            >
                                ➕ Add Your First Expense
                            </button>

                        </div>

                    ) : (

                        <div className="card shadow-sm border-0">

                            <div className="card-body p-0">

                                <div className="table-responsive">

                                    <table className="table table-hover mb-0">

                                        <thead className="table-dark">

                                            <tr>

                                                <th>Description</th>
                                                <th>Category</th>
                                                <th>Amount</th>
                                                <th>Date</th>
                                                <th>Actions</th>

                                            </tr>

                                        </thead>

                                        <tbody>

                                            {
                                                filteredExpenses.map(
                                                    (expense) => (

                                                        <tr
                                                            key={
                                                                expense.expenseId
                                                            }
                                                        >

                                                            <td className="fw-semibold">

                                                                {
                                                                    expense.description ||
                                                                    "No description"
                                                                }

                                                            </td>

                                                            <td>

                                                                <span className="badge bg-secondary">

                                                                    {
                                                                        expense.category
                                                                    }

                                                                </span>

                                                            </td>

                                                            <td className="fw-bold text-danger">

                                                                ₹
                                                                {
                                                                    expense.amount
                                                                }

                                                            </td>

                                                            <td>

                                                                {
                                                                    expense.expenseDate
                                                                }

                                                            </td>

                                                            <td>

                                                                <button
                                                                    className="btn btn-sm btn-outline-primary me-2"
                                                                    onClick={() =>
                                                                        navigate(
                                                                            `/update-expense/${expense.expenseId}`
                                                                        )
                                                                    }
                                                                >
                                                                    ✏️ Edit
                                                                </button>

                                                                <button
                                                                    className="btn btn-sm btn-outline-danger"
                                                                    onClick={() =>
                                                                        deleteExpense(
                                                                            expense.expenseId
                                                                        )
                                                                    }
                                                                >
                                                                    🗑️ Delete
                                                                </button>

                                                            </td>

                                                        </tr>

                                                    )
                                                )
                                            }

                                        </tbody>

                                    </table>

                                </div>

                            </div>

                        </div>

                    )

                }

            </div>

        </>

    );

}

export default ExpenseList;