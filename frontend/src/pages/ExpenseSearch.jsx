import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function ExpenseSearch() {

    const [keyword, setKeyword] = useState("");
    const [category, setCategory] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [minAmount, setMinAmount] = useState("");
    const [maxAmount, setMaxAmount] = useState("");

    const [expenses, setExpenses] = useState([]);

    const userId = localStorage.getItem("userId");

    async function searchExpenses() {

        try {

            const params = {
                userId: userId,
                keyword: keyword || null,
                category: category || null,
                startDate: startDate || null,
                endDate: endDate || null,
                minAmount: minAmount || null,
                maxAmount: maxAmount || null
            };

            const response = await axios.get(
                "http://localhost:8080/api/expenses/search",
                {
                    params: params
                }
            );

            setExpenses(response.data);

        } catch (error) {

            console.log("Failed to search expenses", error);

        }

    }

    function clearFilters() {

        setKeyword("");
        setCategory("");
        setStartDate("");
        setEndDate("");
        setMinAmount("");
        setMaxAmount("");
        setExpenses([]);

    }

    return (

        <>

            <Navbar />

            <div className="container mt-4">

                <h2>Search & Filter Expenses</h2>

                <hr />

                <div className="row g-3">

                    <div className="col-md-4">

                        <label>Search Description</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Example: food"
                            value={keyword}
                            onChange={(e) =>
                                setKeyword(e.target.value)
                            }
                        />

                    </div>

                    <div className="col-md-4">

                        <label>Category</label>

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Example: Food"
                            value={category}
                            onChange={(e) =>
                                setCategory(e.target.value)
                            }
                        />

                    </div>

                    <div className="col-md-4">

                        <label>Start Date</label>

                        <input
                            type="date"
                            className="form-control"
                            value={startDate}
                            onChange={(e) =>
                                setStartDate(e.target.value)
                            }
                        />

                    </div>

                    <div className="col-md-4">

                        <label>End Date</label>

                        <input
                            type="date"
                            className="form-control"
                            value={endDate}
                            onChange={(e) =>
                                setEndDate(e.target.value)
                            }
                        />

                    </div>

                    <div className="col-md-4">

                        <label>Minimum Amount</label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Example: 100"
                            value={minAmount}
                            onChange={(e) =>
                                setMinAmount(e.target.value)
                            }
                        />

                    </div>

                    <div className="col-md-4">

                        <label>Maximum Amount</label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Example: 5000"
                            value={maxAmount}
                            onChange={(e) =>
                                setMaxAmount(e.target.value)
                            }
                        />

                    </div>

                </div>

                <br />

                <button
                    className="btn btn-primary me-2"
                    onClick={searchExpenses}
                >
                    🔍 Search
                </button>

                <button
                    className="btn btn-secondary"
                    onClick={clearFilters}
                >
                    Clear Filters
                </button>

                <hr />

                <h4>Search Results</h4>

                <table className="table table-bordered table-striped">

                    <thead>

                        <tr>

                            <th>Amount</th>
                            <th>Category</th>
                            <th>Description</th>
                            <th>Date</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            expenses.length === 0 ?

                            (

                                <tr>

                                    <td
                                        colSpan="4"
                                        className="text-center"
                                    >
                                        No expenses found
                                    </td>

                                </tr>

                            )

                            :

                            (

                                expenses.map((expense) => (

                                    <tr
                                        key={expense.expenseId}
                                    >

                                        <td>
                                            ₹{expense.amount}
                                        </td>

                                        <td>
                                            {expense.category}
                                        </td>

                                        <td>
                                            {expense.description}
                                        </td>

                                        <td>
                                            {expense.expenseDate}
                                        </td>

                                    </tr>

                                ))

                            )

                        }

                    </tbody>

                </table>

            </div>

        </>

    );

}

export default ExpenseSearch;
