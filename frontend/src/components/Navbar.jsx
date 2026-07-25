import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const firstName = localStorage.getItem("firstName");

    function logout() {

        localStorage.clear();

        navigate("/");

    }

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">

            <div className="container">

                {/* Brand */}

                <Link
                    className="navbar-brand fw-bold"
                    to="/dashboard"
                >
                    💰 Smart Expense Tracker
                </Link>


                {/* Mobile Toggle Button */}

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar"
                >

                    <span className="navbar-toggler-icon"></span>

                </button>


                {/* Navigation */}

                <div
                    className="collapse navbar-collapse"
                    id="mainNavbar"
                >

                    <div className="navbar-nav me-auto">

                        <Link
                            className="nav-link"
                            to="/dashboard"
                        >
                            🏠 Dashboard
                        </Link>

                        <Link
                            className="nav-link"
                            to="/add-expense"
                        >
                            ➕ Add Expense
                        </Link>

                        <Link
                            className="nav-link"
                            to="/expenses"
                        >
                            💸 Expenses
                        </Link>

                        <Link
                            className="nav-link"
                            to="/budget"
                        >
                            💰 Budget
                        </Link>

                        <Link className="nav-link" to="/borrow-lend">
                🤝 Borrow & Lend
               </Link>

                        <Link
                            className="nav-link"
                            to="/category-report"
                        >
                            📊 Categories
                        </Link>

                        <Link
                            className="nav-link"
                            to="/monthly-report"
                        >
                            📅 Monthly Report
                        </Link>

                    </div>




                    {/* Right Side */}

                    <div className="d-flex align-items-center gap-2">

                        <Link
                            to="/profile"
                            className="btn btn-outline-light btn-sm"
                        >
                            👤 {firstName || "Profile"}
                        </Link>

                        <button
                            className="btn btn-danger btn-sm"
                            onClick={logout}
                        >
                            🚪 Logout
                        </button>

                    </div>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;