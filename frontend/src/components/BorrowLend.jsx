import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function BorrowLend() {

    const userId = localStorage.getItem("userId");

    const [records, setRecords] = useState([]);

    const [personName, setPersonName] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("BORROW");
    const [dueDate, setDueDate] = useState("");
    const [remarks, setRemarks] = useState("");

    const [editingId, setEditingId] = useState(null);

    // Search and filter states

    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("ALL");
    const [filterStatus, setFilterStatus] = useState("ALL");


    // Load records

    async function loadRecords() {

        try {

            const response = await axios.get(
                `http://localhost:8080/api/money-records/user/${userId}`
            );

            setRecords(response.data);

        } catch (error) {

            console.log(error);

        }

    }


    useEffect(() => {

        loadRecords();

    }, []);


    // Edit record

    function editRecord(record) {

        setEditingId(record.recordId);

        setPersonName(record.personName);
        setAmount(record.amount);
        setType(record.type);
        setDueDate(record.dueDate);
        setRemarks(record.remarks);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // Add or update record

    async function addRecord(e) {

        e.preventDefault();

        try {

            if (editingId == null) {

                await axios.post(
                    "http://localhost:8080/api/money-records",
                    {
                        userId,
                        personName,
                        amount,
                        type,
                        dueDate,
                        status: "PENDING",
                        remarks
                    }
                );

                alert("Record Added Successfully");

            } else {

                await axios.put(
                    `http://localhost:8080/api/money-records/${editingId}`,
                    {
                        personName,
                        amount,
                        type,
                        dueDate,
                        status: "PENDING",
                        remarks
                    }
                );

                alert("Record Updated Successfully");

            }

            clearForm();

            loadRecords();

        } catch (error) {

            console.log(error);

        }

    }


    // Clear form

    function clearForm() {

        setPersonName("");
        setAmount("");
        setType("BORROW");
        setDueDate("");
        setRemarks("");
        setEditingId(null);

    }


    // Delete record

    async function deleteRecord(recordId) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this record?"
        );

        if (!confirmDelete) {

            return;

        }

        try {

            await axios.delete(
                `http://localhost:8080/api/money-records/${recordId}`
            );

            alert("Record Deleted");

            loadRecords();

        } catch (error) {

            console.log(error);

        }

    }


    // Mark record as completed

    async function markCompleted(recordId) {

        try {

            await axios.put(
                `http://localhost:8080/api/money-records/complete/${recordId}`
            );

            alert("Marked as Completed");

            loadRecords();

        } catch (error) {

            console.log(error);

        }

    }


    // Search and filter records

    const filteredRecords = records

        .filter((record) =>
            record.personName
                .toLowerCase()
                .includes(search.toLowerCase())
        )

        .filter((record) =>
            filterType === "ALL"
                ? true
                : record.type === filterType
        )

        .filter((record) =>
            filterStatus === "ALL"
                ? true
                : record.status === filterStatus
        );


    // Summary calculations

    const totalBorrowed = records

        .filter((record) => record.type === "BORROW")

        .reduce(
            (sum, record) =>
                sum + Number(record.amount),
            0
        );


    const totalLent = records

        .filter((record) => record.type === "LEND")

        .reduce(
            (sum, record) =>
                sum + Number(record.amount),
            0
        );


    const pendingRecords = records.filter(
        (record) =>
            record.status === "PENDING"
    ).length;


    const completedRecords = records.filter(
        (record) =>
            record.status === "COMPLETED"
    ).length;


    return (

        <>

            <Navbar />


            <div className="container mt-5 mb-5">


                {/* Page Header */}

                <div className="text-center mb-4">

                    <h2 className="fw-bold">
                        🤝 Borrow & Lend
                    </h2>

                    <p className="text-muted">
                        Keep track of money you have borrowed or lent
                    </p>

                </div>


                {/* Summary Cards */}

                <div className="row g-3 mb-4">


                    {/* Total Borrowed */}

                    <div className="col-md-3">

                        <div className="card shadow-sm border-0 h-100">

                            <div className="card-body">

                                <p className="text-muted mb-1">
                                    Total Borrowed
                                </p>

                                <h4 className="fw-bold text-primary">
                                    ₹{totalBorrowed.toFixed(2)}
                                </h4>

                            </div>

                        </div>

                    </div>


                    {/* Total Lent */}

                    <div className="col-md-3">

                        <div className="card shadow-sm border-0 h-100">

                            <div className="card-body">

                                <p className="text-muted mb-1">
                                    Total Lent
                                </p>

                                <h4 className="fw-bold text-info">
                                    ₹{totalLent.toFixed(2)}
                                </h4>

                            </div>

                        </div>

                    </div>


                    {/* Pending */}

                    <div className="col-md-3">

                        <div className="card shadow-sm border-0 h-100">

                            <div className="card-body">

                                <p className="text-muted mb-1">
                                    Pending Records
                                </p>

                                <h4 className="fw-bold text-warning">
                                    {pendingRecords}
                                </h4>

                            </div>

                        </div>

                    </div>


                    {/* Completed */}

                    <div className="col-md-3">

                        <div className="card shadow-sm border-0 h-100">

                            <div className="card-body">

                                <p className="text-muted mb-1">
                                    Completed Records
                                </p>

                                <h4 className="fw-bold text-success">
                                    {completedRecords}
                                </h4>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Add / Update Form */}

                <div className="card shadow-sm border-0 mb-4">

                    <div className="card-body p-4">

                        <h5 className="fw-bold mb-4">

                            {editingId == null
                                ? "➕ Add Money Record"
                                : "✏️ Update Money Record"}

                        </h5>


                        <form onSubmit={addRecord}>

                            <div className="row g-3">


                                {/* Person Name */}

                                <div className="col-md-6">

                                    <label className="form-label fw-semibold">
                                        👤 Person Name
                                    </label>

                                    <input
                                        className="form-control"
                                        placeholder="Enter person's name"
                                        value={personName}
                                        onChange={(e) =>
                                            setPersonName(e.target.value)
                                        }
                                        required
                                    />

                                </div>


                                {/* Amount */}

                                <div className="col-md-6">

                                    <label className="form-label fw-semibold">
                                        💰 Amount
                                    </label>

                                    <div className="input-group">

                                        <span className="input-group-text">
                                            ₹
                                        </span>

                                        <input
                                            className="form-control"
                                            type="number"
                                            placeholder="Enter amount"
                                            min="1"
                                            value={amount}
                                            onChange={(e) =>
                                                setAmount(e.target.value)
                                            }
                                            required
                                        />

                                    </div>

                                </div>


                                {/* Type */}

                                <div className="col-md-6">

                                    <label className="form-label fw-semibold">
                                        🔄 Transaction Type
                                    </label>

                                    <select
                                        className="form-select"
                                        value={type}
                                        onChange={(e) =>
                                            setType(e.target.value)
                                        }
                                    >

                                        <option value="BORROW">
                                            💵 Borrowed
                                        </option>

                                        <option value="LEND">
                                            💸 Lent
                                        </option>

                                    </select>

                                </div>


                                {/* Due Date */}

                                <div className="col-md-6">

                                    <label className="form-label fw-semibold">
                                        📅 Due Date
                                    </label>

                                    <input
                                        className="form-control"
                                        type="date"
                                        value={dueDate}
                                        onChange={(e) =>
                                            setDueDate(e.target.value)
                                        }
                                        required
                                    />

                                </div>


                                {/* Remarks */}

                                <div className="col-12">

                                    <label className="form-label fw-semibold">
                                        📝 Remarks
                                    </label>

                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        placeholder="Add any additional details..."
                                        value={remarks}
                                        onChange={(e) =>
                                            setRemarks(e.target.value)
                                        }
                                    />

                                </div>

                            </div>


                            {/* Buttons */}

                            <div className="mt-4 d-flex gap-2">

                                <button
                                    className={
                                        editingId == null
                                            ? "btn btn-primary"
                                            : "btn btn-success"
                                    }
                                    type="submit"
                                >

                                    {editingId == null
                                        ? "💾 Save Record"
                                        : "💾 Update Record"}

                                </button>


                                {
                                    editingId !== null && (

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={clearForm}
                                        >
                                            Cancel
                                        </button>

                                    )
                                }

                            </div>

                        </form>

                    </div>

                </div>


                {/* Search and Filter */}

                <div className="card shadow-sm border-0 mb-4">

                    <div className="card-body">

                        <h5 className="fw-bold mb-3">
                            🔍 Search & Filter Records
                        </h5>

                        <div className="row g-3">


                            {/* Search */}

                            <div className="col-md-4">

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search by person name..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />

                            </div>


                            {/* Type Filter */}

                            <div className="col-md-4">

                                <select
                                    className="form-select"
                                    value={filterType}
                                    onChange={(e) =>
                                        setFilterType(e.target.value)
                                    }
                                >

                                    <option value="ALL">
                                        All Types
                                    </option>

                                    <option value="BORROW">
                                        Borrowed
                                    </option>

                                    <option value="LEND">
                                        Lent
                                    </option>

                                </select>

                            </div>


                            {/* Status Filter */}

                            <div className="col-md-4">

                                <select
                                    className="form-select"
                                    value={filterStatus}
                                    onChange={(e) =>
                                        setFilterStatus(e.target.value)
                                    }
                                >

                                    <option value="ALL">
                                        All Status
                                    </option>

                                    <option value="PENDING">
                                        Pending
                                    </option>

                                    <option value="COMPLETED">
                                        Completed
                                    </option>

                                </select>

                            </div>

                        </div>

                    </div>

                </div>


                {/* Records Table */}

                <div className="card shadow-sm border-0">

                    <div className="card-body">

                        <div className="d-flex justify-content-between align-items-center mb-3">

                            <h5 className="fw-bold mb-0">
                                📋 My Records
                            </h5>

                            <span className="badge bg-secondary">
                                {filteredRecords.length} Record(s)
                            </span>

                        </div>


                        {
                            filteredRecords.length === 0 ? (

                                <div className="text-center p-5">

                                    <div className="display-4">
                                        🤝
                                    </div>

                                    <h5 className="mt-3">
                                        No Records Found
                                    </h5>

                                    <p className="text-muted">
                                        Try changing your search or filters.
                                    </p>

                                </div>

                            ) : (

                                <div className="table-responsive">

                                    <table className="table table-hover align-middle">

                                        <thead className="table-dark">

                                            <tr>

                                                <th>👤 Person</th>
                                                <th>💰 Amount</th>
                                                <th>🔄 Type</th>
                                                <th>📌 Status</th>
                                                <th>📅 Due Date</th>
                                                <th>⚙️ Actions</th>

                                            </tr>

                                        </thead>


                                        <tbody>

                                            {
                                                filteredRecords.map(
                                                    (record) => {

                                                        const isOverdue =
                                                            record.status === "PENDING" &&
                                                            new Date(record.dueDate) < new Date();


                                                        return (

                                                            <tr
                                                                key={
                                                                    record.recordId
                                                                }
                                                            >

                                                                <td className="fw-semibold">
                                                                    {
                                                                        record.personName
                                                                    }
                                                                </td>


                                                                <td className="fw-bold">
                                                                    ₹
                                                                    {
                                                                        record.amount
                                                                    }
                                                                </td>


                                                                <td>

                                                                    {
                                                                        record.type ===
                                                                            "BORROW"

                                                                            ?

                                                                            <span className="badge bg-primary">
                                                                                Borrowed
                                                                            </span>

                                                                            :

                                                                            <span className="badge bg-info text-dark">
                                                                                Lent
                                                                            </span>
                                                                    }

                                                                </td>


                                                                <td>

                                                                    {
                                                                        record.status ===
                                                                            "COMPLETED"

                                                                            ?

                                                                            <span className="badge bg-success">
                                                                                ✓ Completed
                                                                            </span>

                                                                            :

                                                                            <span className="badge bg-warning text-dark">
                                                                                ⏳ Pending
                                                                            </span>
                                                                    }

                                                                </td>


                                                                <td>

                                                                    <span
                                                                        className={
                                                                            isOverdue
                                                                                ? "text-danger fw-bold"
                                                                                : ""
                                                                        }
                                                                    >

                                                                        {
                                                                            record.dueDate
                                                                        }

                                                                        {
                                                                            isOverdue && (

                                                                                <small className="d-block">
                                                                                    ⚠️ Overdue
                                                                                </small>

                                                                            )
                                                                        }

                                                                    </span>

                                                                </td>


                                                                <td>

                                                                    <div className="d-flex gap-2 flex-wrap">


                                                                        {
                                                                            record.status ===
                                                                                "PENDING" && (

                                                                                <button
                                                                                    className="btn btn-sm btn-success"
                                                                                    onClick={() =>
                                                                                        markCompleted(
                                                                                            record.recordId
                                                                                        )
                                                                                    }
                                                                                >
                                                                                    ✓ Complete
                                                                                </button>

                                                                            )
                                                                        }


                                                                        <button
                                                                            className="btn btn-sm btn-outline-primary"
                                                                            onClick={() =>
                                                                                editRecord(
                                                                                    record
                                                                                )
                                                                            }
                                                                        >
                                                                            ✏️ Edit
                                                                        </button>


                                                                        <button
                                                                            className="btn btn-sm btn-outline-danger"
                                                                            onClick={() =>
                                                                                deleteRecord(
                                                                                    record.recordId
                                                                                )
                                                                            }
                                                                        >
                                                                            🗑️ Delete
                                                                        </button>

                                                                    </div>

                                                                </td>

                                                            </tr>

                                                        );

                                                    }

                                                )
                                            }

                                        </tbody>

                                    </table>

                                </div>

                            )

                        }

                    </div>

                </div>

            </div>

        </>

    );

}

export default BorrowLend;