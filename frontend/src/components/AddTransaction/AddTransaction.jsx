import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../../services/api';
import './AddTransaction.css';

function AddTransaction() {
    const navigate = useNavigate();
    const today = new Date();
    const localDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const [categories, setCategories] = useState([]);
    const [transaction, setTransaction] = useState({
        title: '', amount: '', type: 'Expense', category: '', transactionDate: localDate
    });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        async function loadCategories() {
            try {
                const result = await apiRequest('/api/categories');
                setCategories(result || []);
                if (result?.length) {
                    setTransaction(current => ({ ...current, category: current.category || result[0].categoryName }));
                }
            } catch (err) {
                setError(err.message || 'Could not load categories.');
            }
        }
        loadCategories();
    }, []);

    function handleChange(e) {
        setTransaction(current => ({ ...current, [e.target.name]: e.target.value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            await apiRequest('/api/transactions', {
                method: 'POST',
                body: JSON.stringify({ ...transaction, amount: Number(transaction.amount) })
            });
            navigate('/dashboard');
        } catch (err) {
            setError(err.message || 'Could not save this transaction.');
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="add-transaction">
            <section className="transaction-form">
                <div className="transaction-form-heading">
                    <span className="transaction-form-icon">＋</span>
                    <div><h2>Add a transaction</h2><p>Record income or an expense in your Spendly account.</p></div>
                </div>
                {error && <p className="transaction-error" role="alert">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <label htmlFor="transaction-title">Transaction title</label>
                    <input id="transaction-title" type="text" name="title" placeholder="e.g. Grocery shopping"
                        value={transaction.title} onChange={handleChange} maxLength="100" required />

                    <div className="transaction-form-grid">
                        <div><label htmlFor="transaction-amount">Amount (₹)</label>
                            <input id="transaction-amount" type="number" name="amount" placeholder="Enter amount"
                                min="0.01" step="0.01" value={transaction.amount} onChange={handleChange} required /></div>
                        <div><label htmlFor="transaction-type">Type</label>
                            <select id="transaction-type" name="type" value={transaction.type} onChange={handleChange}>
                                <option value="Expense">Expense</option><option value="Income">Income</option>
                            </select></div>
                    </div>

                    <div className="transaction-form-grid">
                        <div><label htmlFor="transaction-category">Category</label>
                            <select id="transaction-category" name="category" value={transaction.category}
                                onChange={handleChange} required>
                                <option value="">Select category</option>
                                {categories.map(item => <option key={item.categoryId} value={item.categoryName}>{item.categoryName}</option>)}
                            </select></div>
                        <div><label htmlFor="transaction-date">Transaction date</label>
                            <input id="transaction-date" type="date" name="transactionDate"
                                value={transaction.transactionDate} onChange={handleChange} required /></div>
                    </div>

                    <div className="transaction-form-actions">
                        <button type="button" className="transaction-cancel" onClick={() => navigate('/dashboard')}>Cancel</button>
                        <button type="submit" disabled={saving || categories.length === 0}>{saving ? 'Saving...' : 'Save transaction'}</button>
                    </div>
                </form>
            </section>
        </div>
    );
}

export default AddTransaction;
