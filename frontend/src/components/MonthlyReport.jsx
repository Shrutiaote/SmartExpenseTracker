import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function MonthlyReport() {

    const navigate = useNavigate();

    const currentDate = new Date();

    const [month, setMonth] = useState(
        currentDate.getMonth() + 1
    );

    const [year, setYear] = useState(
        currentDate.getFullYear()
    );

    const [totalExpense, setTotalExpense] = useState(0);
    const [reportGenerated, setReportGenerated] = useState(false);

    async function getReport() {

        const userId = localStorage.getItem("userId");

        try {

            const response = await axios.get(
                `http://localhost:8080/api/reports/monthly/${userId}?year=${year}&month=${month}`
            );

            setTotalExpense(response.data.totalExpense);
            setReportGenerated(true);

        } catch (error) {

            console.log(error);
            alert("Failed to load report");

        }

    }

    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];

    return (

        <>

            <Navbar />

            <div className="container mt-5 mb-5">

                {/* Header */}

                <div className="text-center mb-4">

                    <h2 className="fw-bold">
                        📅 Monthly Expense Report
                    </h2>

                    <p className="text-muted">
                        Review your total spending for any month
                    </p>

                </div>


                {/* Selection Card */}

                <div className="row justify-content-center">

                    <div className="col-md-8 col-lg-6">

                        <div className="card shadow-sm border-0">

                            <div className="card-body p-4">

                                <h5 className="fw-bold mb-4">
                                    🔍 Select Month
                                </h5>


                                {/* Year */}

                                <div className="mb-3">

                                    <label className="form-label fw-semibold">
                                        📆 Year
                                    </label>

                                    <input
                                        type="number"
                                        className="form-control"
                                        value={year}
                                        min="2000"
                                        max="2100"
                                        onChange={(e) =>
                                            setYear(Number(e.target.value))
                                        }
                                    />

                                </div>


                                {/* Month */}

                                <div className="mb-4">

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

                                        {
                                            monthNames.map(
                                                (monthName, index) => (

                                                    <option
                                                        key={monthName}
                                                        value={index + 1}
                                                    >
                                                        {monthName}
                                                    </option>

                                                )
                                            )
                                        }

                                    </select>

                                </div>


                                {/* Buttons */}

                                <div className="d-flex gap-2">

                                    <button
                                        className="btn btn-primary flex-grow-1"
                                        onClick={getReport}
                                    >
                                        📊 Generate Report
                                    </button>

                                    <button
                                        className="btn btn-outline-secondary"
                                        onClick={() =>
                                            navigate("/dashboard")
                                        }
                                    >
                                        Back
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Report Result */}

                {
                    reportGenerated && (

                        <div className="row justify-content-center mt-4">

                            <div className="col-md-8 col-lg-6">

                                <div className="card shadow-sm border-0">

                                    <div className="card-body text-center p-4">

                                        <div className="display-4 mb-3">
                                            💸
                                        </div>

                                        <h5 className="text-muted">
                                            Total Expense for{" "}
                                            {monthNames[month - 1]} {year}
                                        </h5>

                                        <h1 className="fw-bold text-danger mt-3">
                                            ₹{totalExpense}
                                        </h1>

                                    </div>

                                </div>

                            </div>

                        </div>

                    )

                }

            </div>

        </>

    );

}

export default MonthlyReport;