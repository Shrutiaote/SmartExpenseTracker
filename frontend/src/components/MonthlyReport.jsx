import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function MonthlyReport() {

    const navigate = useNavigate();

    const [month, setMonth] = useState("");
    const [year, setYear] = useState("");
    const [totalExpense, setTotalExpense] = useState(0);

    async function getReport() {

        const userId = localStorage.getItem("userId");

        try {

            const response = await axios.get(
                `http://localhost:8080/api/reports/monthly/${userId}?year=${year}&month=${month}`
            );

            setTotalExpense(response.data.totalExpense);

        } catch (error) {

            console.log(error);
            alert("Failed to load report");

        }

    }

    return (

        <>

         <Navbar />

    <div className="container mt-4">


            <h2>Monthly Expense Report</h2>

            <br />

            <label>Year</label>

            <br />

            <input
            className="form-control"
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="Enter Year"
            />

            <br /><br />

            <label>Month</label>

            <br />

            <input
            className="form-control"
                type="number"
                min="1"
                max="12"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                placeholder="Enter Month"
            />

            <br /><br />

            <button className="btn btn-primary" onClick={getReport}>
                Get Report
            </button>

            <button
                className="btn btn-primary"
                onClick={() => navigate("/dashboard")}
                style={{ marginLeft: "10px" }}
            >
                Back
            </button>

            <hr />

            <h3>Total Expense : ₹{totalExpense}</h3>

    </div>
        </>

    );

}

export default MonthlyReport;