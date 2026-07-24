import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Dashboard() {

    const navigate = useNavigate();
    const [totalExpenses, setTotalExpenses] = useState(0);
    const [totalTransactions, setTotalTransactions] = useState(0);
    const [highestExpense, setHighestExpense] = useState(0);
    const [averageExpense, setAverageExpense] = useState(0);
    const firstName = localStorage.getItem("firstName");
    const [unreadCount, setUnreadCount] = useState(0);

    async function loadDashboard() {

        const userId = localStorage.getItem("userId");

        try {

            const response = await axios.get(
                `http://localhost:8080/api/dashboard/${userId}`
            );

            setTotalExpenses(response.data.totalExpenses);
            setTotalTransactions(response.data.totalTransactions);
            setHighestExpense(response.data.highestExpense);
            setAverageExpense(response.data.averageExpense);

        } catch (error) {

            console.log("Failed to load dashboard");

        }

        

const notificationResponse = await axios.get(
    `http://localhost:8080/api/notifications/unread/${userId}`
);

setUnreadCount(notificationResponse.data.unreadCount);

    }

    useEffect(() => {
        loadDashboard();
    }, []);

    function logout() {

    localStorage.clear();

    navigate("/");

}

    return (
        
           
    <>

       <Navbar />

    <div className="container mt-4">

       <h2>Welcome, {firstName}</h2>

        <hr />
<div className="row">

    <div className="col-md-3">

        <div className="card text-bg-primary">

            <div className="card-body">

                <h5>Total Expenses</h5>

                <h2>₹{totalExpenses}</h2>

            </div>

        </div>

    </div>

    <div className="col-md-3">

        <div className="card text-bg-success">

            <div className="card-body">

                <h5>Transactions</h5>

                <h2>{totalTransactions}</h2>

            </div>

        </div>

    </div>

    <div className="col-md-3">

        <div className="card text-bg-warning">

            <div className="card-body">

                <h5>Highest</h5>

                <h2>₹{highestExpense}</h2>

            </div>

        </div>

    </div>

    <div className="col-md-3">

        <div className="card text-bg-danger">

            <div className="card-body">

                <h5>Average</h5>

                <h2>₹{averageExpense}</h2>

            </div>

        </div>

    </div>

</div>
        
        <br></br>
        <button className="btn btn-primary" onClick={() => navigate("/expenses")}>
            View Expenses
        </button>

        <button className="btn btn-primary" onClick={() => navigate("/category-report")}>
            Category Report
        </button>

        <button className="btn btn-primary" onClick={() => navigate("/monthly-report")}>
            Monthly Report
        </button>

       <button className="btn btn-primary"
    onClick={() => navigate("/notifications")}
    style={{
        position: "relative",
        padding: "10px 20px",
        marginLeft: "10px"
    }}
>
    🔔 Notifications

    {
        unreadCount > 0 &&
        (
            <span
                style={{
                    position: "absolute",
                    top: "-8px",
                    right: "-8px",
                    background: "red",
                    color: "white",
                    borderRadius: "50%",
                    padding: "2px 8px",
                    fontSize: "12px"
                }}
            >
                {unreadCount}
            </span>
        )
    }

</button>

<button
    className="btn btn-secondary"
    onClick={() => navigate("/borrow-lend")}
>
    Borrow & Lend
</button>

<button
    className="btn btn-primary"
    onClick={() => navigate("/budget")}>
    Budget
</button>

<button
    className="btn btn-primary"
    onClick={() => navigate("/expense-search")}
>
    🔍 Search Expenses
</button> 

<button
    className="btn btn-primary"
    onClick={() => navigate("/profile")}
>
    👤 My Profile
</button>

        <button className="btn btn-danger" onClick={logout}>
            Logout
        </button>

        </div> 
    </>

        
    );
}

export default Dashboard;