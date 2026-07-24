import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    function logout() {

        localStorage.clear();

        navigate("/");

    }

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container">

                <Link className="navbar-brand" to="/dashboard">
                    Smart Expense Tracker
                </Link>

                <div className="navbar-nav">

                    <Link className="nav-link" to="/dashboard">
                        Dashboard
                    </Link>

                    <Link className="nav-link" to="/add-expense">
                        Add Expense
                    </Link>

                    <Link className="nav-link" to="/expenses">
                        Expenses
                    </Link>

                    <Link className="nav-link" to="/category-report">
                        Category Report
                    </Link>

                    <Link className="nav-link" to="/monthly-report">
                        Monthly Report
                    </Link>

                    <button className="btn btn-outline-light me-2" onClick={() => navigate("/budget")}>💰 Budget </button>

                    <button
                        className="btn btn-danger ms-3"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;