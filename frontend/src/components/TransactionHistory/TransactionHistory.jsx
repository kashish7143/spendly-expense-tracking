import { useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../../services/api';
import './TransactionHistory.css';

function TransactionHistory() {
    const [transactions, setTransactions] = useState([]);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    async function loadTransactions() {
        try {
            const result = await apiRequest('/api/transactions');
            setTransactions(result || []);
        } catch (err) {
            setError(err.message || 'Could not load transactions.');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { loadTransactions(); }, []);

    const filteredTransactions = useMemo(() => transactions.filter(item => {
        const matchSearch = `${item.title} ${item.category || ''}`.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === 'All' || item.type?.toLowerCase() === filter.toLowerCase();
        return matchSearch && matchFilter;
    }), [transactions, search, filter]);

    async function handleDelete(id) {
        if (!window.confirm('Delete this transaction?')) return;
        try {
            await apiRequest(`/api/transactions/${id}`, { method: 'DELETE' });
            setTransactions(items => items.filter(item => item.id !== id));
        } catch (err) {
            setError(err.message || 'Could not delete transaction.');
        }
    }

    return (
        <div className="history-page">
            <div className="history-heading">
                <div><h2>Transaction history</h2><p>Search and review the income and expenses saved to your account.</p></div>
            </div>

            {error && <p className="history-error" role="alert">{error}</p>}

            <div className="history-controls">
                <input type="search" placeholder="Search by title or category..."
                    value={search} onChange={e => setSearch(e.target.value)} />
                <select value={filter} onChange={e => setFilter(e.target.value)}>
                    <option value="All">All transactions</option>
                    <option value="Income">Income</option>
                    <option value="Expense">Expense</option>
                </select>
            </div>

            <div className="history-table">
                <table>
                    <thead><tr><th>Title</th><th>Category</th><th>Date</th><th>Type</th><th>Amount</th><th>Action</th></tr></thead>
                    <tbody>
                        {loading ? <tr><td colSpan="6">Loading transactions...</td></tr> :
                            filteredTransactions.length === 0 ? <tr><td colSpan="6">No transactions found.</td></tr> :
                            filteredTransactions.map(item => {
                                const isIncome = item.type?.toLowerCase() === 'income';
                                return (
                                    <tr key={item.id}>
                                        <td>{item.title}</td>
                                        <td>{item.category || 'Other'}</td>
                                        <td>{item.transactionDate || '—'}</td>
                                        <td><span className={isIncome ? 'income-tag' : 'expense-tag'}>{item.type}</span></td>
                                        <td className={isIncome ? 'income-amount' : 'expense-amount'}>{isIncome ? '+' : '−'}₹{Number(item.amount).toLocaleString('en-IN')}</td>
                                        <td><button className="history-delete" onClick={() => handleDelete(item.id)}>Delete</button></td>
                                    </tr>
                                );
                            })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TransactionHistory;
