import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";

function CategoryReport() {

    const navigate = useNavigate();

    const [report, setReport] = useState([]);

    async function loadReport() {

        const userId = localStorage.getItem("userId");

        try {

            const response = await axios.get(
                `http://localhost:8080/api/reports/category/${userId}`
            );

            setReport(response.data);

        } catch (error) {

            console.log(error);

        }

    }

    useEffect(() => {

        loadReport();

    }, []);

    return (

        <>

            <Navbar />

            <div className="container mt-5 mb-5">

                {/* Page Header */}

                <div className="text-center mb-4">

                    <h2 className="fw-bold">
                        📊 Category Wise Report
                    </h2>

                    <p className="text-muted">
                        Understand where your money is being spent
                    </p>

                </div>


                {/* Back Button */}

                <div className="mb-4">

                    <button
                        className="btn btn-outline-secondary"
                        onClick={() => navigate("/dashboard")}
                    >
                        ← Back to Dashboard
                    </button>

                </div>


                {/* No Data */}

                {
                    report.length === 0 ? (

                        <div className="card shadow-sm border-0 text-center p-5">

                            <div className="display-4">
                                📊
                            </div>

                            <h4 className="mt-3">
                                No Expense Data Available
                            </h4>

                            <p className="text-muted">
                                Add some expenses to see your category-wise report.
                            </p>

                            <button
                                className="btn btn-primary"
                                onClick={() => navigate("/add-expense")}
                            >
                                ➕ Add Expense
                            </button>

                        </div>

                    ) : (

                        <div className="card shadow-sm border-0">

                            <div className="card-body p-0">

                                <div className="table-responsive">

                                    <table className="table table-hover mb-0">

                                        <thead className="table-dark">

                                            <tr>

                                                <th>🏷️ Category</th>

                                                <th>💰 Total Amount</th>

                                            </tr>

                                        </thead>


                                        <tbody>

                                            {
                                                report.map((item) => (

                                                    <tr key={item.category}>

                                                        <td>

                                                            <span className="badge bg-secondary">
                                                                {item.category}
                                                            </span>

                                                        </td>

                                                        <td className="fw-bold text-danger">

                                                            ₹{item.totalAmount}

                                                        </td>

                                                    </tr>

                                                ))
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

export default CategoryReport;