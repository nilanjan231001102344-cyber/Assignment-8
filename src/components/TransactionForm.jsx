import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../data/sampleTransactions';

export default function TransactionForm({ onAdd }) {
  const today = new Date().toISOString().slice(0, 10);
  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [date, setDate] = useState(today);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleTypeChange = (nextType) => {
    setType(nextType);
    const nextList = nextType === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
    setCategory(nextList[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    if (!title.trim()) {
      setError('Please enter a title or description.');
      return;
    }
    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError('Amount must be greater than 0.');
      return;
    }
    if (!date) {
      setError('Please select a date.');
      return;
    }

    onAdd({
      id: `tx-${Date.now()}`,
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
      date,
      notes: notes.trim(),
    });

    setTitle('');
    setAmount('');
    setNotes('');
    setError('');
  };

  return (
    <section className="card">
      <div className="card-title">
        <span>Add Transaction</span>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Transaction Type</label>
          <div className="type-toggle">
            <button
              type="button"
              className={`type-btn ${type === 'expense' ? 'active-expense' : ''}`}
              onClick={() => handleTypeChange('expense')}
            >
              Expense
            </button>
            <button
              type="button"
              className={`type-btn ${type === 'income' ? 'active-income' : ''}`}
              onClick={() => handleTypeChange('income')}
            >
              Income
            </button>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="tx-title">Title</label>
          <input
            id="tx-title"
            className="input"
            type="text"
            placeholder={type === 'expense' ? 'e.g., Grocery shopping' : 'e.g., Freelance invoice'}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="tx-amount">Amount ($)</label>
          <input
            id="tx-amount"
            className="input"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="tx-category">Category</label>
          <select
            id="tx-category"
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="tx-date">Date</label>
          <input
            id="tx-date"
            className="input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="tx-notes">Notes (optional)</label>
          <input
            id="tx-notes"
            className="input"
            type="text"
            placeholder="Short memo..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          <PlusCircle size={18} />
          Add {type === 'expense' ? 'Expense' : 'Income'}
        </button>
      </form>
    </section>
  );
}
