import { useEffect, useMemo, useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  SAMPLE_TRANSACTIONS,
} from './data/sampleTransactions';
import { exportTransactionsToCsv } from './utils/csvExport';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import ChartsSection from './components/ChartsSection';

const STORAGE_KEY = 'expense_tracker_transactions_v1';

function loadInitialTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to sample data if localStorage is malformed
  }
  return SAMPLE_TRANSACTIONS;
}

export default function App() {
  const [transactions, setTransactions] = useState(loadInitialTransactions);
  const [selectedMonth, setSelectedMonth] = useState('2026-12');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedType, setSelectedType] = useState('ALL');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const allCategories = useMemo(
    () => Array.from(new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])),
    []
  );

  const monthFiltered = useMemo(() => {
    if (!selectedMonth || selectedMonth === 'ALL') return transactions;
    return transactions.filter((tx) => tx.date.startsWith(selectedMonth));
  }, [transactions, selectedMonth]);

  const filteredTransactions = useMemo(() => {
    return monthFiltered
      .filter((tx) => {
        if (selectedCategory !== 'ALL' && tx.category !== selectedCategory) return false;
        if (selectedType !== 'ALL' && tx.type !== selectedType) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            tx.title.toLowerCase().includes(q) ||
            tx.category.toLowerCase().includes(q) ||
            (tx.notes || '').toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [monthFiltered, selectedCategory, selectedType, searchQuery]);

  const summary = useMemo(() => {
    return monthFiltered.reduce(
      (acc, tx) => {
        if (tx.type === 'income') acc.income += Number(tx.amount);
        else acc.expense += Number(tx.amount);
        return acc;
      },
      { income: 0, expense: 0 }
    );
  }, [monthFiltered]);

  const categoryData = useMemo(() => {
    const map = {};
    filteredTransactions
      .filter((tx) => tx.type === 'expense')
      .forEach((tx) => {
        map[tx.category] = (map[tx.category] || 0) + Number(tx.amount);
      });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [filteredTransactions]);

  const monthlyComparisonData = useMemo(() => {
    const map = {};
    transactions.forEach((tx) => {
      const m = tx.date.slice(0, 7);
      if (!map[m]) map[m] = { month: m, income: 0, expense: 0 };
      if (tx.type === 'income') map[m].income += Number(tx.amount);
      else map[m].expense += Number(tx.amount);
    });
    return Object.values(map).sort((a, b) => a.month.localeCompare(b.month));
  }, [transactions]);

  const dailyTrendData = useMemo(() => {
    const map = {};
    filteredTransactions
      .filter((tx) => tx.type === 'expense')
      .forEach((tx) => {
        map[tx.date] = (map[tx.date] || 0) + Number(tx.amount);
      });
    return Object.entries(map)
      .sort(([d1], [d2]) => d1.localeCompare(d2))
      .map(([date, expense]) => ({ date, expense }));
  }, [filteredTransactions]);

  const handleAddTransaction = (newTx) => {
    setTransactions((prev) => [newTx, ...prev]);
    const txMonth = newTx.date.slice(0, 7);
    if (selectedMonth !== 'ALL' && selectedMonth !== txMonth) {
      setSelectedMonth(txMonth);
    }
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  };

  const handleResetDemo = () => {
    setTransactions(SAMPLE_TRANSACTIONS);
    setSelectedMonth('2026-12');
    setSearchQuery('');
    setSelectedCategory('ALL');
    setSelectedType('ALL');
  };

  const monthLabel = selectedMonth === 'ALL' ? 'All Time' : selectedMonth;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-title">
          <h1>Expense Tracker</h1>
          <p>Record, categorize, filter, and analyze your income and expenses</p>
        </div>

        <div className="topbar-actions">
          <input
            type="month"
            className="month-picker"
            value={selectedMonth === 'ALL' ? '' : selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value || 'ALL')}
            aria-label="Filter by month"
          />
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setSelectedMonth((m) => (m === 'ALL' ? '2026-12' : 'ALL'))}
          >
            {selectedMonth === 'ALL' ? 'Current Month' : 'Show All Months'}
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => exportTransactionsToCsv(filteredTransactions)}
            disabled={filteredTransactions.length === 0}
          >
            <Download size={16} />
            Export CSV
          </button>
          <button type="button" className="btn btn-outline" onClick={handleResetDemo}>
            <RotateCcw size={16} />
            Reset Sample
          </button>
        </div>
      </header>

      <SummaryCards
        monthLabel={monthLabel}
        income={summary.income}
        expense={summary.expense}
        count={monthFiltered.length}
      />

      <div className="main-grid">
        <TransactionForm onAdd={handleAddTransaction} />
        <TransactionList
          transactions={filteredTransactions}
          categories={allCategories}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          onDelete={handleDeleteTransaction}
        />
      </div>

      <ChartsSection
        categoryData={categoryData}
        monthlyComparisonData={monthlyComparisonData}
        dailyTrendData={dailyTrendData}
      />
    </div>
  );
}
