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

        <div className="container mt-4">
            <h2>Category Wise Report</h2>

            <button className="btn btn-primary" onClick={() => navigate("/dashboard")}>
                Back to Dashboard
            </button>

            <br /><br />

           <table className="table table-striped table-hover">

                <thead>

                    <tr>

                        <th>Category</th>
                        <th>Total Amount</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        report.map((item) => (

                            <tr key={item.category}>

                                <td>{item.category}</td>

                                <td>₹{item.totalAmount}</td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </div>
        </>

    );

}

export default CategoryReport;