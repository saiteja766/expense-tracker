import { useEffect, useState } from 'react';
import { api } from './api';
import './App.css';

const emptyForm = () => ({
  title: '',
  amount: '',
  category: 'Food',
  date: new Date().toLocaleDateString('en-CA'),
});

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => api().then(setExpenses);

  useEffect(() => {
    load().catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const reset = () => {
    setForm(emptyForm());
    setEditId(null);
  };

  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      await api(editId ? `/${editId}` : '', editId ? 'PUT' : 'POST', form);
      reset();
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this expense?')) return;
    setError('');
    try {
      await api(`/${id}`, 'DELETE');
      if (id === editId) reset();
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  function edit(x) {
    setEditId(x._id);
    setForm({ title: x.title, amount: x.amount, category: x.category, date: x.date.slice(0, 10) });
  }

  const total = expenses.reduce((sum, x) => sum + x.amount, 0);

  return (
    <main>
      <h1>Expense Tracker</h1>
      <form onSubmit={submit}>
        <input name="title" placeholder="Title" value={form.title} onChange={change} maxLength="60" required />
        <input name="amount" type="number" min="0.01" step="0.01" placeholder="Amount" value={form.amount} onChange={change} required />
        <select name="category" value={form.category} onChange={change}>
          {['Food', 'Travel', 'Bills', 'Other'].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="date" type="date" value={form.date} onChange={change} required />
        <button>{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      {error && <p className="error">{error}</p>}
      <h2>Total: ₹{total.toFixed(2)}</h2>
      {loading && <p>Loading...</p>}
      {!loading && expenses.length === 0 && <p>No expenses yet.</p>}

      <ul>
        {expenses.map((x) => (
          <li key={x._id}>
            <span>{x.title} ({x.category}, {x.date.slice(0, 10)})</span>
            <strong>₹{x.amount.toFixed(2)}</strong>
            <button onClick={() => edit(x)}>Edit</button>
            <button onClick={() => remove(x._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}