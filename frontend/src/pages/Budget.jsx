import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function Budget() {

    const [month, setMonth] = useState(new Date().getMonth() + 1);
    const [year, setYear] = useState(new Date().getFullYear());
    const [budgetAmount, setBudgetAmount] = useState("");

    const [summary, setSummary] = useState({
        budgetAmount: 0,
        spentAmount: 0,
        remainingAmount: 0,
        progressPercentage: 0,
        exceeded: false
    });

    const userId = localStorage.getItem("userId");

    async function loadBudget() {

        try {

            const response = await axios.get(
                `http://localhost:8080/api/budgets/summary/${userId}/${month}/${year}`
            );

            setSummary(response.data);
            setBudgetAmount(response.data.budgetAmount);

        } catch (error) {

            console.log(error);

        }

    }

    async function saveBudget() {

        try {

            await axios.post(
                "http://localhost:8080/api/budgets",
                {
                    userId,
                    month,
                    year,
                    budgetAmount
                }
            );

            alert("Budget Saved Successfully");

            loadBudget();

        } catch (error) {

            console.log(error);

            alert("Failed to Save Budget");

        }

    }

    useEffect(() => {

        loadBudget();

    }, [month, year]);

    return (

        <>

            <Navbar />

            <div className="container mt-5 mb-5">

                {/* Page Header */}

                <div className="text-center mb-4">

                    <h2 className="fw-bold">
                        💰 Monthly Budget
                    </h2>

                    <p className="text-muted">
                        Set your budget and keep your spending under control
                    </p>

                </div>


                {/* Budget Setup Card */}

                <div className="card shadow-sm border-0 mb-4">

                    <div className="card-body p-4">

                        <h5 className="fw-bold mb-4">
                            ⚙️ Set Your Budget
                        </h5>

                        <div className="row g-3">

                            {/* Month */}

                            <div className="col-md-4">

                                <label className="form-label fw-semibold">
                                    📅 Month
                                </label>

                                <select
                                    className="form-select"
                                    value={month}
                                    onChange={(e) =>
                                        setMonth(Number(e.target.value))
                                    }
                                >

                                    <option value="1">January</option>
                                    <option value="2">February</option>
                                    <option value="3">March</option>
                                    <option value="4">April</option>
                                    <option value="5">May</option>
                                    <option value="6">June</option>
                                    <option value="7">July</option>
                                    <option value="8">August</option>
                                    <option value="9">September</option>
                                    <option value="10">October</option>
                                    <option value="11">November</option>
                                    <option value="12">December</option>

                                </select>

                            </div>


                            {/* Year */}

                            <div className="col-md-4">

                                <label className="form-label fw-semibold">
                                    📆 Year
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={year}
                                    min="2020"
                                    onChange={(e) =>
                                        setYear(Number(e.target.value))
                                    }
                                />

                            </div>


                            {/* Budget Amount */}

                            <div className="col-md-4">

                                <label className="form-label fw-semibold">
                                    💵 Budget Amount
                                </label>

                                <div className="input-group">

                                    <span className="input-group-text">
                                        ₹
                                    </span>

                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Enter budget amount"
                                        value={budgetAmount}
                                        min="1"
                                        onChange={(e) =>
                                            setBudgetAmount(e.target.value)
                                        }
                                    />

                                </div>

                            </div>

                        </div>


                        <button
                            className="btn btn-primary mt-4 px-4"
                            onClick={saveBudget}
                        >
                            💾 Save Budget
                        </button>

                    </div>

                </div>


                {/* Summary Cards */}

                <div className="row g-4 mb-4">


                    {/* Budget */}

                    <div className="col-md-6 col-lg-3">

                        <div className="card border-0 shadow-sm h-100">

                            <div className="card-body">

                                <div className="d-flex justify-content-between">

                                    <div>

                                        <p className="text-muted mb-1">
                                            Monthly Budget
                                        </p>

                                        <h3 className="fw-bold">
                                            ₹{summary.budgetAmount}
                                        </h3>

                                    </div>

                                    <span className="fs-2">
                                        💰
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Spent */}

                    <div className="col-md-6 col-lg-3">

                        <div className="card border-0 shadow-sm h-100">

                            <div className="card-body">

                                <div className="d-flex justify-content-between">

                                    <div>

                                        <p className="text-muted mb-1">
                                            Total Spent
                                        </p>

                                        <h3 className="fw-bold text-danger">
                                            ₹{summary.spentAmount}
                                        </h3>

                                    </div>

                                    <span className="fs-2">
                                        💸
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Remaining */}

                    <div className="col-md-6 col-lg-3">

                        <div className="card border-0 shadow-sm h-100">

                            <div className="card-body">

                                <div className="d-flex justify-content-between">

                                    <div>

                                        <p className="text-muted mb-1">
                                            Remaining
                                        </p>

                                        <h3
                                            className={
                                                summary.remainingAmount < 0
                                                    ? "fw-bold text-danger"
                                                    : "fw-bold text-success"
                                            }
                                        >
                                            ₹{summary.remainingAmount}
                                        </h3>

                                    </div>

                                    <span className="fs-2">
                                        💵
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>


                    {/* Progress */}

                    <div className="col-md-6 col-lg-3">

                        <div className="card border-0 shadow-sm h-100">

                            <div className="card-body">

                                <div className="d-flex justify-content-between">

                                    <div>

                                        <p className="text-muted mb-1">
                                            Budget Used
                                        </p>

                                        <h3 className="fw-bold">
                                            {summary.progressPercentage.toFixed(1)}%
                                        </h3>

                                    </div>

                                    <span className="fs-2">
                                        📊
                                    </span>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Progress Section */}

                <div className="card border-0 shadow-sm">

                    <div className="card-body p-4">

                        <div className="d-flex justify-content-between mb-2">

                            <h5 className="fw-bold mb-0">
                                📈 Spending Progress
                            </h5>

                            <span
                                className={
                                    summary.exceeded
                                        ? "badge bg-danger"
                                        : "badge bg-success"
                                }
                            >
                                {
                                    summary.exceeded
                                        ? "Budget Exceeded"
                                        : "Within Budget"
                                }
                            </span>

                        </div>


                        <div
                            className="progress"
                            style={{ height: "25px" }}
                        >

                            <div
                                className={
                                    summary.exceeded
                                        ? "progress-bar bg-danger"
                                        : "progress-bar bg-success"
                                }
                                style={{
                                    width: `${Math.min(
                                        summary.progressPercentage,
                                        100
                                    )}%`
                                }}
                            >

                                {summary.progressPercentage.toFixed(0)}%

                            </div>

                        </div>


                        <p className="text-muted mt-3 mb-0">

                            {
                                summary.exceeded
                                    ? "You have exceeded your budget. Consider reducing your expenses."
                                    : "You are currently within your monthly budget."
                            }

                        </p>

                    </div>

                </div>

            </div>

        </>

    );

}

export default Budget;