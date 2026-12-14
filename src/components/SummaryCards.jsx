import { ArrowDownRight, ArrowUpRight, Wallet, Receipt } from 'lucide-react';

const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

export default function SummaryCards({ monthLabel, income, expense, count }) {
  const balance = income - expense;
  const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

  return (
    <section className="summary-grid" aria-label="Monthly summary">
      <div className="card summary-card">
        <div>
          <div className="summary-label">Monthly Income ({monthLabel})</div>
          <div className="summary-value text-income">{fmt(income)}</div>
          <div className="summary-sub">Total inflows</div>
        </div>
        <div className="summary-icon bg-income">
          <ArrowUpRight size={22} />
        </div>
      </div>

      <div className="card summary-card">
        <div>
          <div className="summary-label">Monthly Expenses ({monthLabel})</div>
          <div className="summary-value text-expense">{fmt(expense)}</div>
          <div className="summary-sub">Total outflows</div>
        </div>
        <div className="summary-icon bg-expense">
          <ArrowDownRight size={22} />
        </div>
      </div>

      <div className="card summary-card">
        <div>
          <div className="summary-label">Net Balance</div>
          <div className={`summary-value ${balance >= 0 ? 'text-income' : 'text-expense'}`}>
            {fmt(balance)}
          </div>
          <div className="summary-sub">Savings rate: {savingsRate}%</div>
        </div>
        <div className="summary-icon bg-primary">
          <Wallet size={22} />
        </div>
      </div>

      <div className="card summary-card">
        <div>
          <div className="summary-label">Transactions</div>
          <div className="summary-value">{count}</div>
          <div className="summary-sub">Records in selected period</div>
        </div>
        <div className="summary-icon bg-slate">
          <Receipt size={22} />
        </div>
      </div>
    </section>
  );
}
