
import { Routes, Route } from 'react-router-dom';

import Home from './components/Home/Home.jsx';
import Dashboard from './components/Dashboard/Dashboard.jsx';
import About from './components/About/About.jsx';

import Login from './authorization/Login/Login.jsx';
import Signup from './authorization/Signup/Signup.jsx';

import AddTransaction from './components/AddTransaction/AddTransaction.jsx';
import TransactionHistory from './components/TransactionHistory/TransactionHistory.jsx';

import AppLayout from './components/AppLayout/AppLayout.jsx';
import DashboardLayout from './components/DashboardLayout/DashboardLayout.jsx';

import Budget from './components/Budget/Budget.jsx';
import Reports from './components/Reports/Reports.jsx';

function App() {
    return (
        <Routes>

            {/* Home and Public Pages */}

            <Route
                path="/"
                element={
                    <AppLayout>
                        <Home />
                    </AppLayout>
                }
            />

            <Route
                path="/about"
                element={
                    <AppLayout>
                        <About />
                    </AppLayout>
                }
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/signup"
                element={<Signup />}
            />

            {/* Dashboard Pages */}

            <Route
                path="/dashboard"
                element={
                    <DashboardLayout
                        title="Dashboard"
                        subtitle="Welcome back to Spendly!"
                    >
                        <Dashboard />
                    </DashboardLayout>
                }
            />

            <Route
                path="/add-transaction"
                element={
                    <DashboardLayout
                        title="Add Transaction"
                        subtitle="Record your income and expenses."
                    >
                        <AddTransaction />
                    </DashboardLayout>
                }
            />

            <Route
                path="/transactions"
                element={
                    <DashboardLayout
                        title="Transactions"
                        subtitle="View and manage your transactions."
                    >
                        <TransactionHistory />
                    </DashboardLayout>
                }
            />

            <Route
                path="/budget"
                element={
                    <DashboardLayout
                        title="Budget Management"
                        subtitle="Plan your monthly spending."
                    >
                        <Budget />
                    </DashboardLayout>
                }
            />

            <Route
                path="/reports"
                element={
                    <DashboardLayout
                        title="Reports"
                        subtitle="Understand your spending habits."
                    >
                        <Reports />
                    </DashboardLayout>
                }
            />

        </Routes>
    );
}

export default App;
