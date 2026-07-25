import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {

    const navigate = useNavigate();

    const userId = localStorage.getItem("userId");
    const firstName = localStorage.getItem("firstName");

    const [totalExpense, setTotalExpense] = useState(0);
    const [monthlyExpense, setMonthlyExpense] = useState(0);
    const [categoryCount, setCategoryCount] = useState(0);
    const [expenseCount, setExpenseCount] = useState(0);

    async function loadDashboardData() {

        try {

            // Load all expenses
            const expenseResponse = await axios.get(
                `http://localhost:8080/api/expenses/user/${userId}`
            );

            const expenses = expenseResponse.data;

            setExpenseCount(expenses.length);

            // Calculate total expense
            const total = expenses.reduce(
                (sum, expense) =>
                    sum + Number(expense.amount),
                0
            );

            setTotalExpense(total);


            // Current month and year
            const currentDate = new Date();

            const currentMonth =
                currentDate.getMonth() + 1;

            const currentYear =
                currentDate.getFullYear();


            // Calculate current month expense
            const monthlyTotal = expenses
                .filter((expense) => {

                    const expenseDate =
                        new Date(expense.expenseDate);

                    return (

                        expenseDate.getMonth() + 1 === currentMonth &&
                        expenseDate.getFullYear() === currentYear

                    );

                })
                .reduce(
                    (sum, expense) =>
                        sum + Number(expense.amount),
                    0
                );

            setMonthlyExpense(monthlyTotal);


            // Count unique categories
            const categories = new Set(
                expenses.map(
                    (expense) => expense.category
                )
            );

            setCategoryCount(categories.size);

        } catch (error) {

            console.log(
                "Failed to load dashboard data",
                error
            );

        }

    }

    useEffect(() => {

        loadDashboardData();

    }, []);


    return (

        <>

            <Navbar />


            <div className="container mt-5 mb-5">


                {/* Welcome Section */}

                <div className="mb-4">

                    <h2 className="fw-bold">

                        Welcome back, {firstName || "User"} 👋

                    </h2>

                    <p className="text-muted">

                        Here's an overview of your financial activity.

                    </p>

                </div>


                {/* Dashboard Cards */}

                <div className="row">


                    {/* Total Expense */}

                    <div className="col-md-4 mb-4">

                        <div
                            className="card shadow-sm h-100"
                            style={{
                                borderTop:
                                    "5px solid #dc3545"
                            }}
                        >

                            <div className="card-body">

                                <div className="d-flex justify-content-between">

                                    <div>

                                        <h5 className="text-muted">
                                            Total Expenses
                                        </h5>

                                        <h3 className="fw-bold">
                                            ₹{totalExpense.toFixed(2)}
                                        </h3>

                                    </div>

                                    <div
                                        className="rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: "50px",
                                            height: "50px",
                                            backgroundColor:
                                                "#fde2e2",
                                            fontSize: "24px"
                                        }}
                                    >
                                        💸
                                    </div>

                                </div>

                                <p className="text-muted mt-3">
                                    Your overall spending
                                </p>

                                <button
                                    className="btn btn-outline-danger w-100"
                                    onClick={() =>
                                        navigate("/expenses")
                                    }
                                >
                                    View Expenses →
                                </button>

                            </div>

                        </div>

                    </div>


                    {/* Monthly Expense */}

                    <div className="col-md-4 mb-4">

                        <div
                            className="card shadow-sm h-100"
                            style={{
                                borderTop:
                                    "5px solid #0d6efd"
                            }}
                        >

                            <div className="card-body">

                                <div className="d-flex justify-content-between">

                                    <div>

                                        <h5 className="text-muted">
                                            This Month
                                        </h5>

                                        <h3 className="fw-bold">
                                            ₹{monthlyExpense.toFixed(2)}
                                        </h3>

                                    </div>

                                    <div
                                        className="rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: "50px",
                                            height: "50px",
                                            backgroundColor:
                                                "#dbeafe",
                                            fontSize: "24px"
                                        }}
                                    >
                                        📅
                                    </div>

                                </div>

                                <p className="text-muted mt-3">
                                    Expenses this month
                                </p>

                                <button
                                    className="btn btn-outline-primary w-100"
                                    onClick={() =>
                                        navigate("/monthly-report")
                                    }
                                >
                                    View Monthly Report →
                                </button>

                            </div>

                        </div>

                    </div>


                    {/* Number of Expenses */}

                    <div className="col-md-4 mb-4">

                        <div
                            className="card shadow-sm h-100"
                            style={{
                                borderTop:
                                    "5px solid #198754"
                            }}
                        >

                            <div className="card-body">

                                <div className="d-flex justify-content-between">

                                    <div>

                                        <h5 className="text-muted">
                                            Total Records
                                        </h5>

                                        <h3 className="fw-bold">
                                            {expenseCount}
                                        </h3>

                                    </div>

                                    <div
                                        className="rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: "50px",
                                            height: "50px",
                                            backgroundColor:
                                                "#d1e7dd",
                                            fontSize: "24px"
                                        }}
                                    >
                                        🧾
                                    </div>

                                </div>

                                <p className="text-muted mt-3">
                                    Total expense records
                                </p>

                                <button
                                    className="btn btn-outline-success w-100"
                                    onClick={() =>
                                        navigate("/expenses")
                                    }
                                >
                                    Manage Expenses →
                                </button>

                            </div>

                        </div>

                    </div>


                    {/* Categories */}

                    <div className="col-md-4 mb-4">

                        <div
                            className="card shadow-sm h-100"
                            style={{
                                borderTop:
                                    "5px solid #fd7e14"
                            }}
                        >

                            <div className="card-body">

                                <div className="d-flex justify-content-between">

                                    <div>

                                        <h5 className="text-muted">
                                            Categories
                                        </h5>

                                        <h3 className="fw-bold">
                                            {categoryCount}
                                        </h3>

                                    </div>

                                    <div
                                        className="rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: "50px",
                                            height: "50px",
                                            backgroundColor:
                                                "#ffe5d0",
                                            fontSize: "24px"
                                        }}
                                    >
                                        📊
                                    </div>

                                </div>

                                <p className="text-muted mt-3">
                                    Categories used for expenses
                                </p>

                                <button
                                    className="btn btn-outline-warning w-100"
                                    onClick={() =>
                                        navigate(
                                            "/category-report"
                                        )
                                    }
                                >
                                    View Categories →
                                </button>

                            </div>

                        </div>

                    </div>


                    {/* Budget */}

                    <div className="col-md-4 mb-4">

                        <div
                            className="card shadow-sm h-100"
                            style={{
                                borderTop:
                                    "5px solid #20c997"
                            }}
                        >

                            <div className="card-body">

                                <div className="d-flex justify-content-between">

                                    <div>

                                        <h5 className="text-muted">
                                            Monthly Budget
                                        </h5>

                                        <h3 className="fw-bold">
                                            💰
                                        </h3>

                                    </div>

                                    <div
                                        className="rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: "50px",
                                            height: "50px",
                                            backgroundColor:
                                                "#d1f2eb",
                                            fontSize: "24px"
                                        }}
                                    >
                                        🎯
                                    </div>

                                </div>

                                <p className="text-muted mt-3">
                                    Set and track your monthly budget
                                </p>

                                <button
                                    className="btn btn-outline-success w-100"
                                    onClick={() =>
                                        navigate("/budget")
                                    }
                                >
                                    Manage Budget →
                                </button>

                            </div>

                        </div>

                    </div>


                    {/* Borrow & Lend */}

                    <div className="col-md-4 mb-4">

                        <div
                            className="card shadow-sm h-100"
                            style={{
                                borderTop:
                                    "5px solid #6f42c1"
                            }}
                        >

                            <div className="card-body">

                                <div className="d-flex justify-content-between">

                                    <div>

                                        <h5 className="text-muted">
                                            Borrow & Lend
                                        </h5>

                                        <h3 className="fw-bold">
                                            🤝
                                        </h3>

                                    </div>

                                    <div
                                        className="rounded-circle d-flex align-items-center justify-content-center"
                                        style={{
                                            width: "50px",
                                            height: "50px",
                                            backgroundColor:
                                                "#f0e7ff",
                                            fontSize: "24px"
                                        }}
                                    >
                                        💸
                                    </div>

                                </div>

                                <p className="text-muted mt-3">
                                    Track money borrowed or lent to others
                                </p>

                                <button
                                    className="btn w-100"
                                    style={{
                                        backgroundColor:
                                            "#6f42c1",
                                        color: "white"
                                    }}
                                    onClick={() =>
                                        navigate(
                                            "/borrow-lend"
                                        )
                                    }
                                >
                                    View Borrow & Lend →
                                </button>

                            </div>

                        </div>

                    </div>


                </div>


                {/* Quick Actions */}

                <div className="card shadow-sm border-0 mt-3">

                    <div className="card-body">

                        <h5 className="fw-bold mb-3">
                            Quick Actions
                        </h5>

                        <div className="d-flex gap-2 flex-wrap">

                            <button
                                className="btn btn-primary"
                                onClick={() =>
                                    navigate("/add-expense")
                                }
                            >
                                ➕ Add Expense
                            </button>

                            <button
                                className="btn btn-outline-primary"
                                onClick={() =>
                                    navigate("/expenses")
                                }
                            >
                                📋 View Expenses
                            </button>

                            <button
                                className="btn btn-outline-success"
                                onClick={() =>
                                    navigate("/budget")
                                }
                            >
                                💰 Manage Budget
                            </button>

                            <button
                                className="btn btn-outline-secondary"
                                onClick={() =>
                                    navigate("/profile")
                                }
                            >
                                👤 My Profile
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </>

    );

}

export default Dashboard;