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

        }

    }

    useEffect(() => {

        loadBudget();

    }, [month, year]);

    return (

        <>

            <Navbar />

            <div className="container mt-4">

                <h2>Monthly Budget</h2>

                <hr />

                <div className="row">

                    <div className="col-md-4">

                        <label>Month</label>

                        <input
                            type="number"
                            className="form-control"
                            value={month}
                            min="1"
                            max="12"
                            onChange={(e) => setMonth(e.target.value)}
                        />

                    </div>

                    <div className="col-md-4">

                        <label>Year</label>

                        <input
                            type="number"
                            className="form-control"
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                        />

                    </div>

                    <div className="col-md-4">

                        <label>Budget Amount</label>

                        <input
                            type="number"
                            className="form-control"
                            value={budgetAmount}
                            onChange={(e) => setBudgetAmount(e.target.value)}
                        />

                    </div>

                </div>

                <br />

                <button
                    className="btn btn-primary"
                    onClick={saveBudget}
                >
                    Save Budget
                </button>

                <hr />

                <div className="row">

                    <div className="col-md-3">

                        <div className="card text-bg-primary">

                            <div className="card-body">

                                <h5>Budget</h5>

                                <h3>₹{summary.budgetAmount}</h3>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card text-bg-success">

                            <div className="card-body">

                                <h5>Spent</h5>

                                <h3>₹{summary.spentAmount}</h3>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card text-bg-warning">

                            <div className="card-body">

                                <h5>Remaining</h5>

                                <h3>₹{summary.remainingAmount}</h3>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card text-bg-danger">

                            <div className="card-body">

                                <h5>Progress</h5>

                                <h3>{summary.progressPercentage.toFixed(1)}%</h3>

                            </div>

                        </div>

                    </div>

                </div>

                <br />

                <div className="progress">

                    <div
                        className={
                            summary.exceeded
                                ? "progress-bar bg-danger"
                                : "progress-bar bg-success"
                        }
                        style={{
                           width: `${Math.min(summary.progressPercentage, 100)}%`
                        }}
                    >

                       {summary.progressPercentage.toFixed(0)}%

                    </div>

                </div>

                <div className="mt-3">

    {
        summary.exceeded ?

        <span className="badge bg-danger fs-6">
            Budget Exceeded
        </span>

        :

        <span className="badge bg-success fs-6">
            Within Budget
        </span>

    }

</div>

            </div>

        </>

    );

}

export default Budget;