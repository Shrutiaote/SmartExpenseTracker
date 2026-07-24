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
import BorrowLend from "./components/BorrowLend";
import Budget from "./pages/Budget";
import ExpenseSearch from "./pages/ExpenseSearch";
import Profile from "./pages/Profile";
import ChangePassword from "./pages/ChangePassword";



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
                <Route path="/borrow-lend" element={<BorrowLend/>}/>
                <Route path="/budget" element={<Budget />} />
                <Route path="/expense-search" element={<ExpenseSearch />}/>
                <Route path="/profile" element={<Profile />}/>
                <Route path="/change-password" element={<ChangePassword />}/>



            </Routes>
        </BrowserRouter>
    );
}


export default App;