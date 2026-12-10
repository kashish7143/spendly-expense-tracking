import { useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../../services/api';
import './Budget.css';

const categoryOptions = ['Food', 'Shopping', 'Travel', 'Bills', 'Entertainment', 'Other'];

function money(value) {
    return Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

function Budget() {
    const today = new Date();
    const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    const [budget, setBudget] = useState('');
    const [category, setCategory] = useState('Food');
    const [month, setMonth] = useState(currentMonth);
    const [budgets, setBudgets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    async function loadBudgets() {
        try {
            const result = await apiRequest('/api/budgets');
            setBudgets(result || []);
        } catch (err) {
            setError(err.message || 'Could not load budgets.');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { loadBudgets(); }, []);

    const visibleBudgets = useMemo(
        () => budgets.filter(item => item.month === month),
        [budgets, month]
    );

    const totalBudget = visibleBudgets.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const totalSpent = visibleBudgets.reduce((sum, item) => sum + Number(item.spent || 0), 0);
    const remaining = totalBudget - totalSpent;

    async function handleSubmit(e) {
        e.preventDefault();
        if (Number(budget) <= 0) {
            setError('Please enter a budget amount greater than zero.');
            return;
        }

        setSaving(true);
        setError('');
        try {
            await apiRequest('/api/budgets', {
                method: 'POST',
                body: JSON.stringify({ category, amount: Number(budget), month })
            });
            setBudget('');
            await loadBudgets();
        } catch (err) {
            setError(err.message || 'Could not save this budget.');
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id) {
        if (!window.confirm('Delete this budget?')) return;
        try {
            await apiRequest(`/api/budgets/${id}`, { method: 'DELETE' });
            setBudgets(items => items.filter(item => item.id !== id));
        } catch (err) {
            setError(err.message || 'Could not delete this budget.');
        }
    }

    return (
        <div className="budget-page">
            <div className="budget-heading">
                <div>
                    <h1>Budget management</h1>
                    <p>Set category limits and compare them with your actual expenses.</p>
                </div>
                <label className="budget-month-filter">Showing month
                    <input type="month" value={month} onChange={e => setMonth(e.target.value)} />
                </label>
            </div>

            {error && <p className="budget-error" role="alert">{error}</p>}

            <div className="budget-summary">
                <div className="budget-card"><p>Total budget</p><h2>₹{money(totalBudget)}</h2></div>
                <div className="budget-card"><p>Amount spent</p><h2 className="spent">₹{money(totalSpent)}</h2></div>
                <div className="budget-card"><p>Remaining</p><h2 className="remaining">₹{money(remaining)}</h2></div>
            </div>

            <section className="budget-form-section">
                <div className="budget-section-heading">
                    <div><h2>Set a category budget</h2><p>Actual spending is calculated from your saved expense transactions.</p></div>
                </div>
                <form onSubmit={handleSubmit} className="budget-entry-form">
                    <div className="budget-field">
                        <label htmlFor="budget-category">Category</label>
                        <select id="budget-category" value={category} onChange={e => setCategory(e.target.value)}>
                            {categoryOptions.map(item => <option key={item} value={item}>{item}</option>)}
                        </select>
                    </div>
                    <div className="budget-field">
                        <label htmlFor="budget-amount">Monthly limit (₹)</label>
                        <input id="budget-amount" type="number" min="1" step="0.01"
                            placeholder="e.g. 5000" value={budget}
                            onChange={e => setBudget(e.target.value)} required />
                    </div>
                    <div className="budget-field">
                        <label htmlFor="budget-month">Month</label>
                        <input id="budget-month" type="month" value={month}
                            onChange={e => setMonth(e.target.value)} required />
                    </div>
                    <button type="submit" disabled={saving}>{saving ? 'Saving...' : '＋ Add budget'}</button>
                </form>
            </section>

            <section className="budget-list">
                <div className="budget-section-heading">
                    <div><h2>Your budgets</h2><p>{month} · {visibleBudgets.length} budget(s)</p></div>
                </div>
                {loading ? <p className="empty-budget">Loading budgets...</p> :
                    visibleBudgets.length === 0 ? (
                        <p className="empty-budget">No budgets for this month. Add one above to get started.</p>
                    ) : visibleBudgets.map(item => {
                        const amount = Number(item.amount || 0);
                        const spent = Number(item.spent || 0);
                        const percent = amount > 0 ? Math.min((spent / amount) * 100, 100) : 0;
                        const overBudget = spent > amount;
                        return (
                            <article className="budget-item" key={item.id}>
                                <div className="budget-item-heading">
                                    <div><h3>{item.category}</h3><p>₹{money(spent)} spent of ₹{money(amount)}</p></div>
                                    <div className="budget-item-actions">
                                        <strong className={overBudget ? 'over-budget' : ''}>{Math.round(percent)}%</strong>
                                        <button className="delete-budget" onClick={() => handleDelete(item.id)}>Delete</button>
                                    </div>
                                </div>
                                <div className="budget-progress">
                                    <div className={`progress-fill ${overBudget ? 'progress-over' : ''}`} style={{ width: `${percent}%` }}></div>
                                </div>
                                <p className="budget-remaining-line">
                                    {overBudget ? `Over budget by ₹${money(spent - amount)}` : `₹${money(amount - spent)} remaining`}
                                </p>
                            </article>
                        );
                    })}
            </section>
        </div>
    );
}

export default Budget;
