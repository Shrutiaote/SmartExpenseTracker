import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ExpenseList from "./components/ExpenseList";
import Register from "./components/Register";
import AddExpense from "./components/AddExpense";
import UpdateExpense from "./components/UpdateExpense";
import CategoryReport from "./components/CategoryReport";
import MonthlyReport from "./components/MonthlyReport";
import Notification from "./pages/Notification";



function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/expenses" element={<ExpenseList />} />
                <Route path="/register" element={<Register />} />
                <Route path="/add-expense" element={<AddExpense />} />
                <Route path="/update-expense/:expenseId" element={<UpdateExpense />} />
                <Route path="/category-report" element={<CategoryReport />}/>
                <Route path="/monthly-report" element={<MonthlyReport />}/>
                <Route path="/notifications" element={<Notification />} />
                

            </Routes>
        </BrowserRouter>
    );
}


export default App;