
import { useEffect, useState } from 'react';
import { apiRequest } from '../../services/api';
import './Reports.css';

const chartColors = [
    '#2563eb',
    '#16a34a',
    '#f59e0b',
    '#9333ea',
    '#ef4444',
    '#0891b2',
    '#64748b'
];

function money(value) {
    return Number(value || 0).toLocaleString('en-IN', {
        maximumFractionDigits: 2
    });
}

function createDonutGradient(categories) {
    const total = categories.reduce(
        (sum, item) => sum + Number(item.amount || 0), 0
    );

    if (total <= 0) {
        return '#e8eef7 0% 100%';
    }

    let currentPosition = 0;

    const sections = categories.map((item, index) => {
        const percentage = (Number(item.amount || 0) / total) * 100;
        const start = currentPosition;
        currentPosition += percentage;

        return `${chartColors[index % chartColors.length]} ${start}% ${currentPosition}%`;
    });

    return `conic-gradient(${sections.join(', ')})`;
}

function Reports() {
    const today = new Date();

    const currentMonth =
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;

    const [month, setMonth] = useState(currentMonth);

    const [report, setReport] = useState({
        income: 0,
        expense: 0,
        balance: 0,
        categories: []
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        async function loadReport() {
            setLoading(true);
            setError('');

            try {
                const result = await apiRequest(
                    `/api/reports?month=${encodeURIComponent(month)}`
                );

                if (active) {
                    setReport(result);
                }
            } catch (err) {
                if (active) {
                    setError(err.message || 'Could not load report data.');
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadReport();

        return () => {
            active = false;
        };
    }, [month]);

    const income = Number(report.income || 0);
    const expense = Number(report.expense || 0);
    const balance = Number(report.balance || 0);

    const categories = (report.categories || []).filter(
        item => Number(item.amount) > 0
    );

    const totalCategoryExpense = categories.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
    );

    const maxOverview = Math.max(income, expense, 1);

    const highestCategory = categories.length > 0
        ? categories.reduce((highest, item) =>
            Number(item.amount) > Number(highest.amount) ? item : highest
        )
        : null;

    const savingsRate = income > 0
        ? (balance / income) * 100
        : 0;

    const monthLabel = month
        ? new Intl.DateTimeFormat('en-IN', {
            month: 'long',
            year: 'numeric'
        }).format(new Date(`${month}-01T12:00:00`))
        : 'Selected month';

    return (
        <div className="reports-page">

            {/* Page Heading */}
            <div className="reports-heading">
                <div>
                    <span className="reports-kicker">
                        YOUR MONEY, IN PERSPECTIVE
                    </span>

                    <h1>Financial Reports</h1>

                    <p>
                        Understand your income, expenses and spending habits.
                    </p>
                </div>

                <label className="reports-month">
                    Report Month

                    <input
                        type="month"
                        value={month}
                        onChange={e => setMonth(e.target.value)}
                    />
                </label>
            </div>

            {error && (
                <p className="reports-error" role="alert">
                    {error}
                </p>
            )}

            {/* Summary Cards */}
            <div className="report-summary">

                <div className="report-card">
                    <span className="report-icon income-icon">↗</span>
                    <p>Total Income</p>
                    <h2 className="report-income">₹{money(income)}</h2>
                    <small>Money received</small>
                </div>

                <div className="report-card">
                    <span className="report-icon expense-icon">↘</span>
                    <p>Total Expenses</p>
                    <h2 className="report-expense">₹{money(expense)}</h2>
                    <small>Money spent</small>
                </div>

                <div className="report-card">
                    <span className="report-icon balance-icon">₹</span>
                    <p>Net Balance</p>
                    <h2 className="report-balance">₹{money(balance)}</h2>
                    <small>Income minus expenses</small>
                </div>

            </div>

            {/* Income vs Expense Chart */}
            <section className="report-panel">

                <div className="reports-section-title">
                    <div>
                        <h2>Income vs Expenses</h2>
                        <p>Monthly comparison for {monthLabel}</p>
                    </div>
                </div>

                {loading ? (
                    <p className="report-empty">Loading chart...</p>
                ) : (
                    <div className="comparison-chart">

                        <div className="comparison-item">
                            <div className="comparison-label">
                                <span>
                                    <i className="legend-dot income-dot"></i>
                                    Income
                                </span>

                                <strong>₹{money(income)}</strong>
                            </div>

                            <div className="comparison-track">
                                <div
                                    className="comparison-fill income-fill"
                                    style={{
                                        width: `${(income / maxOverview) * 100}%`
                                    }}
                                ></div>
                            </div>
                        </div>

                        <div className="comparison-item">
                            <div className="comparison-label">
                                <span>
                                    <i className="legend-dot expense-dot"></i>
                                    Expenses
                                </span>

                                <strong>₹{money(expense)}</strong>
                            </div>

                            <div className="comparison-track">
                                <div
                                    className="comparison-fill expense-fill"
                                    style={{
                                        width: `${(expense / maxOverview) * 100}%`
                                    }}
                                ></div>
                            </div>
                        </div>

                        {income === 0 && expense === 0 && (
                            <p className="report-empty">
                                No income or expense transactions found for this month.
                            </p>
                        )}

                    </div>
                )}

            </section>

            {/* Category Donut Chart */}
            <section className="report-panel">

                <div className="reports-section-title">
                    <div>
                        <h2>Expense by Category</h2>
                        <p>See how your money is distributed across categories.</p>
                    </div>
                </div>

                {loading ? (
                    <p className="report-empty">Loading category analysis...</p>
                ) : categories.length === 0 ? (
                    <p className="report-empty">
                        No expense transactions found for this month.
                    </p>
                ) : (
                    <div className="category-analytics">

                        <div
                            className="donut-chart"
                            style={{
                                background: createDonutGradient(categories)
                            }}
                            role="img"
                            aria-label="Donut chart showing expense distribution by category"
                        >
                            <div className="donut-hole">
                                <span>Total Spent</span>
                                <strong>₹{money(totalCategoryExpense)}</strong>
                            </div>
                        </div>

                        <div className="category-legend">

                            {categories.map((item, index) => {
                                const percentage = totalCategoryExpense > 0
                                    ? (Number(item.amount) / totalCategoryExpense) * 100
                                    : 0;

                                return (
                                    <div className="legend-item" key={item.name}>
                                        <div className="legend-name">
                                            <i
                                                className="legend-dot"
                                                style={{
                                                    backgroundColor: chartColors[index % chartColors.length]
                                                }}
                                            ></i>

                                            <strong>{item.name}</strong>
                                        </div>

                                        <div className="legend-amount">
                                            <strong>₹{money(item.amount)}</strong>
                                            <span>{percentage.toFixed(1)}%</span>
                                        </div>
                                    </div>
                                );
                            })}

                        </div>

                    </div>
                )}

            </section>

            {/* Monthly Insights */}
            <section className="report-insights">

                <div className="reports-section-title">
                    <div>
                        <h2>Monthly Insights</h2>
                        <p>A quick overview of your financial activity.</p>
                    </div>
                </div>

                {loading ? (
                    <p className="report-empty">Calculating insights...</p>
                ) : (
                    <div className="insights-grid">

                        <div className="insight-card">
                            <span>Highest Spending Category</span>

                            <h3>
                                {highestCategory ? highestCategory.name : 'No data'}
                            </h3>

                            <p>
                                {highestCategory
                                    ? `₹${money(highestCategory.amount)} spent in this category.`
                                    : 'Add expense transactions to see this insight.'}
                            </p>
                        </div>

                        <div className="insight-card">
                            <span>Net Savings Rate</span>

                            <h3>{savingsRate.toFixed(1)}%</h3>

                            <p>
                                {income > 0
                                    ? 'Calculated from your net balance and total income.'
                                    : 'Add income transactions to calculate your savings rate.'}
                            </p>
                        </div>

                        <div className="insight-card">
                            <span>Financial Status</span>

                            <h3 className={balance >= 0 ? 'status-positive' : 'status-negative'}>
                                {income === 0 && expense === 0
                                    ? 'No activity'
                                    : balance >= 0
                                        ? 'Positive Balance'
                                        : 'Negative Balance'}
                            </h3>

                            <p>
                                {balance >= 0
                                    ? 'Your recorded income is equal to or greater than your expenses.'
                                    : 'Your recorded expenses are greater than your income.'}
                            </p>
                        </div>

                    </div>
                )}

            </section>

            {/* Monthly Summary */}
            <section className="report-footer">
                <h3>Monthly Summary</h3>

                <p>
                    {loading
                        ? 'Calculating your monthly summary...'
                        : `For ${monthLabel}, your recorded income is ₹${money(income)}, your expenses are ₹${money(expense)}, and your net balance is ₹${money(balance)}.`}
                </p>
            </section>

        </div>
    );
}

export default Reports;
