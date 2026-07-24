import { useEffect, useState } from "react";
import axios from "axios";

function BorrowLend() {

    const userId = localStorage.getItem("userId");

    const [records, setRecords] = useState([]);

    const [personName, setPersonName] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("BORROW");
    const [dueDate, setDueDate] = useState("");
    const [remarks, setRemarks] = useState("");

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

    const [editingId, setEditingId] = useState(null);

    function editRecord(record) {

    setEditingId(record.recordId);

    setPersonName(record.personName);
    setAmount(record.amount);
    setType(record.type);
    setDueDate(record.dueDate);
    setRemarks(record.remarks);

}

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

    setEditingId(null);
}

            setPersonName("");
        setAmount("");
        setType("BORROW");
        setDueDate("");
        setRemarks("");

        // Reload the table
        loadRecords();

    } catch (error) {

        console.log(error);

    }

}


    async function deleteRecord(recordId) {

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

    return (

        <div className="container mt-4">

            <h2>Borrow & Lend</h2>

            <form onSubmit={addRecord}>

                <input
                    className="form-control mb-2"
                    placeholder="Person Name"
                    value={personName}
                    onChange={(e)=>setPersonName(e.target.value)}
                />

                <input
                    className="form-control mb-2"
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e)=>setAmount(e.target.value)}
                />

                <select
                    className="form-control mb-2"
                    value={type}
                    onChange={(e)=>setType(e.target.value)}
                >
                    <option value="BORROW">Borrow</option>
                    <option value="LEND">Lend</option>
                </select>

                <input
                    className="form-control mb-2"
                    type="date"
                    value={dueDate}
                    onChange={(e)=>setDueDate(e.target.value)}
                />

                <textarea
                    className="form-control mb-2"
                    placeholder="Remarks"
                    value={remarks}
                    onChange={(e)=>setRemarks(e.target.value)}
                />

                <button className="btn btn-primary">
    {
        editingId == null
            ? "Save Record"
            : "Update Record"
    }
</button>

            </form>

            <hr/>

            <table className="table table-bordered">

                <thead>

                    <tr>

                        <th>Person</th>
                        <th>Amount</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Due Date</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        records.map(record=>(

                           <tr key={record.recordId}>

    <td>{record.personName}</td>

    <td>₹{record.amount}</td>

    <td>{record.type}</td>

    <td>
        {
            record.status === "COMPLETED"
            ?
            <span className="badge bg-success">
                Completed
            </span>
            :
            <span className="badge bg-warning text-dark">
                Pending
            </span>
        }
    </td>

    <td
    style={{
        color:
            record.status === "PENDING" &&
            new Date(record.dueDate) < new Date()
                ? "red"
                : "black",
        fontWeight:
            record.status === "PENDING" &&
            new Date(record.dueDate) < new Date()
                ? "bold"
                : "normal"
    }}
>
    {record.dueDate}
</td>

    <td>

        <button
            className="btn btn-success btn-sm"
            onClick={() => markCompleted(record.recordId)}
        >
            Complete
        </button>

        <button
    className="btn btn-warning btn-sm me-2"
    onClick={() => editRecord(record)}>
    Edit
</button>

        <button
            className="btn btn-danger btn-sm ms-2"
            onClick={() => deleteRecord(record.recordId)}
        >
            Delete
        </button>

    </td>

</tr>

                        ))
                    }

                </tbody>

            </table>

        </div>

    );

}

export default BorrowLend;