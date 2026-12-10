
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { apiRequest } from '../../services/api';
import './DashboardLayout.css';

function DashboardLayout({ title, subtitle, children }) {
    const [user, setUser] = useState(null);
    const [loadingUser, setLoadingUser] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        async function loadUser() {
            try {
                const data = await apiRequest('/api/users/me');
                setUser(data);
            } catch {
                navigate('/login', { replace: true });
            } finally {
                setLoadingUser(false);
            }
        }

        loadUser();
    }, [navigate]);

    async function handleLogout() {
        try {
            await apiRequest('/api/users/logout', {
                method: 'POST'
            });
        } catch {
            // Continue to login even if logout request fails
        } finally {
            navigate('/login', { replace: true });
        }
    }

    const firstName =
        user?.name?.trim().split(' ')[0] || 'there';

    return (
        <div className="app-dashboard">

            {/* Sidebar */}
            <aside className="app-sidebar">

                <Link to="/dashboard" className="app-logo">
                    <span>₹</span> Spendly
                </Link>

                <p className="app-menu-heading">
                    WORKSPACE
                </p>

                <nav className="app-nav">

                    <NavLink to="/dashboard">
                        ▦ <span>Dashboard</span>
                    </NavLink>

                    <NavLink to="/transactions">
                        ⇄ <span>Transactions</span>
                    </NavLink>

                    <NavLink to="/budget">
                        ◷ <span>Budget</span>
                    </NavLink>

                    <NavLink to="/reports">
                        ▥ <span>Reports</span>
                    </NavLink>

                </nav>

                {/* Account Details */}
                <div className="app-account">

                    <div className="account-avatar">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>

                    <div className="account-details">
                        <strong>
                            {loadingUser
                                ? 'Loading...'
                                : (user?.name || 'My Account')}
                        </strong>

                        <span>
                            {user?.email || 'Personal account'}
                        </span>
                    </div>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                        title="Log out"
                        aria-label="Log out"
                    >
                        ↪
                    </button>

                </div>

            </aside>

            {/* Main Content */}
            <main className="app-main">

                {/* Topbar */}
                <header className="app-topbar">

                    <div>
                        <h1>{title}</h1>
                        <p>{subtitle}</p>
                    </div>

                    <div className="topbar-actions">

                        <div className="topbar-greeting">
                            <span>
                                Hello, <strong>
                                    {loadingUser ? '...' : firstName}
                                </strong>
                            </span>

                            <small>
                                Welcome back to Spendly
                            </small>
                        </div>

                        {/* Show button only on Transactions page */}
                        {title === 'Transactions' && (
                            <Link
                                to="/add-transaction"
                                className="topbar-button"
                            >
                                ＋ Add Transaction
                            </Link>
                        )}

                    </div>

                </header>

                {/* Page Content */}
                <div className="app-page-content">
                    {children}
                </div>

            </main>

        </div>
    );
}

export default DashboardLayout;
