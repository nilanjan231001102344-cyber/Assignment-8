import { Trash2 } from 'lucide-react';

export default function TransactionList({
  transactions,
  categories,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedType,
  onTypeChange,
  onDelete,
}) {
  return (
    <section className="card">
      <div className="card-title">
        <span>Transactions ({transactions.length})</span>
      </div>

      <div className="filters-bar">
        <input
          className="input"
          type="search"
          placeholder="Search by title or notes..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <select
          className="select"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="ALL">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          className="select"
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value)}
          aria-label="Filter by type"
        >
          <option value="ALL">All Types</option>
          <option value="expense">Expenses Only</option>
          <option value="income">Income Only</option>
        </select>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          No matching transactions found. Try adjusting your search or filters.
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Title</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id}>
                  <td>{tx.date}</td>
                  <td>
                    <strong>{tx.title}</strong>
                    {tx.notes && (
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{tx.notes}</div>
                    )}
                  </td>
                  <td>
                    <span className="badge">{tx.category}</span>
                  </td>
                  <td style={{ textTransform: 'capitalize' }}>{tx.type}</td>
                  <td className={tx.type === 'income' ? 'text-income' : 'text-expense'}>
                    <strong>
                      {tx.type === 'income' ? '+' : '-'}${Number(tx.amount).toFixed(2)}
                    </strong>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-danger-ghost"
                      onClick={() => onDelete(tx.id)}
                      title="Delete transaction"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
