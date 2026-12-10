import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../../services/api';
import './Dashboard.css';

function SummaryCard({ title, amount, symbol, tone }) {
    return (
        <article className={`summary-card ${tone || ''}`}>
            <div className="summary-card-icon">{symbol}</div>
            <p>{title}</p>
            <h2>₹{Number(amount || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</h2>
        </article>
    );
}

function Dashboard() {
    const [data, setData] = useState({
        income: 0, expense: 0, balance: 0, recentTransactions: []
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function loadDashboard() {
            try {
                const result = await apiRequest('/api/dashboard');
                setData(result);
            } catch (err) {
                setError(err.message || 'Could not load dashboard data.');
            } finally {
                setLoading(false);
            }
        }
        loadDashboard();
    }, []);

    return (
        <div className="dashboard-content">
            <div className="dashboard-welcome">
                <div>
                    <span className="dashboard-kicker">YOUR FINANCIAL SNAPSHOT</span>
                    <h2>Your money, at a glance</h2>
                    <p>Here is the latest summary of your recorded transactions.</p>
                </div>
                <Link to="/add-transaction" className="dashboard-add-link">＋ Add transaction</Link>
            </div>

            {error && <p className="dashboard-error" role="alert">{error}</p>}

            <div className="summary-cards">
                <SummaryCard title="Total Balance" amount={data.balance} symbol="₹" tone="balance-card" />
                <SummaryCard title="Total Income" amount={data.income} symbol="↗" tone="income-card" />
                <SummaryCard title="Total Expenses" amount={data.expense} symbol="↘" tone="expense-card" />
            </div>

            <section className="recent-transactions">
                <div className="section-heading">
                    <div><h2>Recent transactions</h2><p>Your latest money activity</p></div>
                    <Link to="/transactions">View all →</Link>
                </div>

                {loading ? <p className="no-data">Loading transactions...</p> :
                    data.recentTransactions?.length === 0 ? (
                        <div className="empty-dashboard">
                            <span>₹</span>
                            <h3>No transactions yet</h3>
                            <p>Add your first income or expense to see your financial summary here.</p>
                            <Link to="/add-transaction">Add your first transaction</Link>
                        </div>
                    ) : (
                        <div className="dashboard-transaction-list">
                            {data.recentTransactions.map(item => (
                                <div className="transaction-row" key={item.id}>
                                    <div className="transaction-category-icon">{item.type?.toLowerCase() === 'income' ? '↗' : '↘'}</div>
                                    <div className="transaction-main">
                                        <strong>{item.title}</strong>
                                        <span>{item.category || 'Other'} · {item.transactionDate || 'Date not set'}</span>
                                    </div>
                                    <strong className={item.type?.toLowerCase() === 'income' ? 'amount-income' : 'amount-expense'}>
                                        {item.type?.toLowerCase() === 'income' ? '+' : '−'}₹{Number(item.amount).toLocaleString('en-IN')}
                                    </strong>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
    );
}

export default Dashboard;
