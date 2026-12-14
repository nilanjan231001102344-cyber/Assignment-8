import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from 'recharts';

const PIE_COLORS = [
  '#4f46e5',
  '#ef4444',
  '#f59e0b',
  '#10b981',
  '#06b6d4',
  '#ec4899',
  '#8b5cf6',
  '#64748b',
];

export default function ChartsSection({ categoryData, monthlyComparisonData, dailyTrendData }) {
  return (
    <section className="charts-grid" aria-label="Expense analytics charts">
      <div className="card">
        <div className="card-title">Expenses by Category (Pie Chart)</div>
        {categoryData.length === 0 ? (
          <div className="empty-state">No expense records for the selected period.</div>
        ) : (
          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={92}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {categoryData.map((entry, idx) => (
                    <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(val) => `$${Number(val).toFixed(2)}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-title">Income vs Expense (Bar Chart)</div>
        {monthlyComparisonData.length === 0 ? (
          <div className="empty-state">No data available for comparison.</div>
        ) : (
          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyComparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(val) => `$${Number(val).toFixed(2)}`} />
                <Legend />
                <Bar dataKey="income" name="Income" fill="#16a34a" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expense" name="Expense" fill="#dc2626" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="card chart-wide">
        <div className="card-title">Per-Day Expenses Trend (Line Chart)</div>
        {dailyTrendData.length === 0 ? (
          <div className="empty-state">No daily expenses recorded in this period.</div>
        ) : (
          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(val) => `$${Number(val).toFixed(2)}`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="expense"
                  name="Daily Expense"
                  stroke="#4f46e5"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </section>
  );
}
