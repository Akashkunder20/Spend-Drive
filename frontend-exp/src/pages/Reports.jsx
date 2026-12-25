import { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import {
  formatCurrency,
  getUserCurrency,
  currencySymbols,
} from "../utils/currency";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./Reports.css";

const categoryOptions = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Education",
  "Other",
];

const barColors = [
  "#e99a76",
  "#7d9f8c",
  "#9f91d9",
  "#e1b25d",
  "#cf84a4",
  "#75a8bd",
];

function Reports() {
  const [expenses, setExpenses] = useState([]);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [category, setCategory] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const currency = getUserCurrency();

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/expenses", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = response.data.expenses || [];
        setExpenses(data);
        setFilteredExpenses(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load reports.");
      } finally {
        setLoading(false);
      }
    };

    fetchExpenses();
  }, []);

  const handleApplyFilter = () => {
    const result = expenses.filter((expense) => {
      const expenseDate = new Date(expense.date).toISOString().split("T")[0];

      const matchesCategory = !category || expense.category === category;
      const matchesFromDate = !fromDate || expenseDate >= fromDate;
      const matchesToDate = !toDate || expenseDate <= toDate;

      return matchesCategory && matchesFromDate && matchesToDate;
    });

    setFilteredExpenses(result);
  };

  const handleClearFilter = () => {
    setCategory("");
    setFromDate("");
    setToDate("");
    setFilteredExpenses(expenses);
  };

  const reportData = useMemo(() => {
    const totalSpending = filteredExpenses.reduce(
      (total, expense) => total + Number(expense.amount || 0),
      0
    );

    const totalTransactions = filteredExpenses.length;
    const averageExpense =
      totalTransactions > 0 ? totalSpending / totalTransactions : 0;

    const highestExpense =
      filteredExpenses.length > 0
        ? filteredExpenses.reduce((highest, expense) =>
            Number(expense.amount) > Number(highest.amount) ? expense : highest
          )
        : null;

    const categoryTotals = filteredExpenses.reduce((result, expense) => {
      const name = expense.category || "Other";
      result[name] = (result[name] || 0) + Number(expense.amount || 0);
      return result;
    }, {});

    const categoryChartData = Object.entries(categoryTotals)
      .map(([categoryName, amount]) => ({
        category: categoryName,
        amount,
      }))
      .sort((a, b) => b.amount - a.amount);

    const monthlyTotals = filteredExpenses.reduce((result, expense) => {
      const date = new Date(expense.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
        2,
        "0"
      )}`;

      if (!result[key]) {
        result[key] = {
          month: date.toLocaleString("en-IN", {
            month: "short",
            year: "numeric",
          }),
          amount: 0,
        };
      }

      result[key].amount += Number(expense.amount || 0);
      return result;
    }, {});

    const monthlyChartData = Object.entries(monthlyTotals)
      .sort(([firstKey], [secondKey]) => firstKey.localeCompare(secondKey))
      .map(([, data]) => data);

    return {
      totalSpending,
      totalTransactions,
      averageExpense,
      highestExpense,
      categoryTotals,
      categoryChartData,
      monthlyChartData,
    };
  }, [filteredExpenses]);

  if (loading) {
    return (
      <main className="reports-page">
        <div className="reports-loader">
          <div className="reports-loader-icon">◒</div>
          <p>Composing your spending report...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="reports-page">
      <div className="reports-shell">
        <header className="reports-header">
          <div>
            <p className="report-label">FINANCIAL OVERVIEW</p>
            <h1>Your spending story</h1>
            <p>Explore your habits and find room for mindful choices.</p>
          </div>

          <div className="report-date-note">
            <span>◒</span>
            Updated just now
          </div>
        </header>

        {error && (
          <div className="report-error">
            <span>!</span>
            {error}
          </div>
        )}

        <section className="report-filter-panel">
          <div className="filter-panel-heading">
            <div>
              <p className="report-label">CUSTOMIZE VIEW</p>
              <h2>Shape your report</h2>
            </div>
            <span className="filter-decoration">⌁</span>
          </div>

          <div className="report-fields">
            <label>
              Category
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="">All categories</option>
                {categoryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label>
              From date
              <input
                type="date"
                value={fromDate}
                onChange={(event) => setFromDate(event.target.value)}
              />
            </label>

            <label>
              To date
              <input
                type="date"
                value={toDate}
                onChange={(event) => setToDate(event.target.value)}
              />
            </label>

            <div className="report-filter-actions">
              <button className="apply-report-filter" onClick={handleApplyFilter}>
                View report
              </button>
              <button className="clear-report-filter" onClick={handleClearFilter}>
                Reset
              </button>
            </div>
          </div>
        </section>

        <section className="report-stats">
          <article className="report-total-card">
            <span className="stat-caption">TOTAL SPENDING</span>
          <h2>
  {formatCurrency(reportData.totalSpending, currency)}
</h2>
            <p>
              Across <strong>{reportData.totalTransactions}</strong> recorded
              transactions
            </p>
           <span className="total-card-mark">
  {currencySymbols[currency] || "₹"}
</span>
          </article>

          <article className="report-small-stat sage-stat">
            <div className="small-stat-icon">◌</div>
            <p>Average expense</p>
           <h3>
  {formatCurrency(reportData.averageExpense, currency)}
</h3>
            <span>Per transaction</span>
          </article>

          <article className="report-small-stat peach-stat">
            <div className="small-stat-icon">↗</div>
            <p>Highest expense</p>
           <h3>
  {formatCurrency(
    reportData.highestExpense?.amount,
    currency
  )}
</h3>
            <span>{reportData.highestExpense?.title || "No expense yet"}</span>
          </article>
        </section>

        <section className="report-charts-grid">
          <article className="chart-paper category-chart-paper">
            <div className="chart-heading">
              <div>
                <p className="report-label">BREAKDOWN</p>
                <h2>Where your money goes</h2>
              </div>
              <span className="chart-heading-icon">◐</span>
            </div>

            {reportData.categoryChartData.length > 0 ? (
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={reportData.categoryChartData}
                    margin={{ top: 10, right: 2, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid
                      vertical={false}
                      stroke="#ddd8cf"
                      strokeDasharray="3 5"
                    />
                    <XAxis
                      dataKey="category"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#7f8078", fontSize: 11 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9a9b92", fontSize: 11 }}
                     tickFormatter={(value) =>
  `${currencySymbols[currency] || ""}${value}`
}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(157, 148, 128, 0.10)" }}
                      formatter={(value) => [
  formatCurrency(value, currency),
  "Spent",
]}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #ddd7ce",
                        background: "#f9f5ed",
                        fontSize: "12px",
                      }}
                    />
                    <Bar
                      dataKey="amount"
                      fill="#e99a76"
                      radius={[10, 10, 3, 3]}
                      maxBarSize={48}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="report-no-data">
                No spending data is available for these filters.
              </p>
            )}
          </article>

          <article className="category-summary-paper donut-chart-paper">
  <div className="chart-heading">
    <div>
      <p className="report-label">DISTRIBUTION</p>
      <h2>Where your money goes</h2>
    </div>
    <span className="chart-heading-icon">◉</span>
  </div>

  {reportData.categoryChartData.length > 0 ? (
    <>
      <div className="donut-chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={reportData.categoryChartData}
              dataKey="amount"
              nameKey="category"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={3}
              stroke="none"
            >
              {reportData.categoryChartData.map((entry, index) => (
                <Cell
                  key={`cell-${entry.category}`}
                  fill={barColors[index % barColors.length]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name) => [
                formatCurrency(value, currency),
                name,
              ]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #ddd7ce",
                background: "#f9f5ed",
                fontSize: "12px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="donut-center">
          <span>Total</span>
          <strong>
            {formatCurrency(reportData.totalSpending, currency)}
          </strong>
        </div>
      </div>

      <div className="donut-legend">
        {reportData.categoryChartData.map((item, index) => {
          const percent = reportData.totalSpending
            ? Math.round(
                (item.amount / reportData.totalSpending) * 100
              )
            : 0;

          return (
            <div className="donut-legend-item" key={item.category}>
              <div className="donut-legend-name">
                <i
                  style={{
                    backgroundColor:
                      barColors[index % barColors.length],
                  }}
                />
                <span>{item.category}</span>
              </div>

              <strong>{percent}%</strong>
            </div>
          );
        })}
      </div>
    </>
  ) : (
    <p className="report-no-data">
      Your spending distribution will appear here.
    </p>
  )}
</article>
        </section>

        <section className="chart-paper monthly-paper">
  <div className="chart-heading">
    <div>
      <p className="report-label">TIMELINE</p>
      <h2>Your monthly rhythm</h2>
    </div>

    <div className="monthly-chart-meta">
      <span className="monthly-trend-dot" />
      <span>Spending trend</span>
    </div>
  </div>

  {reportData.monthlyChartData.length > 0 ? (
    <>
      <div className="chart-wrap monthly-chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={reportData.monthlyChartData}
            margin={{
              top: 20,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="monthlySpendingGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#7d9f8c"
                  stopOpacity={0.35}
                />
                <stop
                  offset="100%"
                  stopColor="#7d9f8c"
                  stopOpacity={0.03}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="#ddd8cf"
              strokeDasharray="3 5"
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#7f8078",
                fontSize: 11,
              }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#9a9b92",
                fontSize: 11,
              }}
              tickFormatter={(value) =>
                `${currencySymbols[currency] || ""}${value}`
              }
            />

            <Tooltip
              formatter={(value) => [
                formatCurrency(value, currency),
                "Spent",
              ]}
              labelFormatter={(label) => label}
              cursor={{
                stroke: "#b9b5aa",
                strokeWidth: 1,
                strokeDasharray: "4 4",
              }}
              contentStyle={{
                borderRadius: "14px",
                border: "1px solid #ddd7ce",
                background: "#f9f5ed",
                fontSize: "12px",
                boxShadow: "0 8px 25px rgba(70, 68, 60, 0.08)",
              }}
            />

            <Area
              type="monotone"
              dataKey="amount"
              stroke="#7d9f8c"
              strokeWidth={3}
              fill="url(#monthlySpendingGradient)"
              dot={{
                r: 4,
                fill: "#f9f5ed",
                stroke: "#7d9f8c",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 7,
                fill: "#7d9f8c",
                stroke: "#f9f5ed",
                strokeWidth: 3,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="monthly-chart-footer">
        {(() => {
          const highestMonth =
            reportData.monthlyChartData.reduce(
              (highest, current) =>
                current.amount > highest.amount ? current : highest,
              reportData.monthlyChartData[0]
            );

          const lowestMonth =
            reportData.monthlyChartData.reduce(
              (lowest, current) =>
                current.amount < lowest.amount ? current : lowest,
              reportData.monthlyChartData[0]
            );

          return (
            <>
              <div className="monthly-highlight">
                <span className="monthly-highlight-label">
                  Highest month
                </span>

                <strong>
                  {formatCurrency(highestMonth.amount, currency)}
                </strong>

                <small>{highestMonth.month}</small>
              </div>

              <div className="monthly-highlight">
                <span className="monthly-highlight-label">
                  Lowest month
                </span>

                <strong>
                  {formatCurrency(lowestMonth.amount, currency)}
                </strong>

                <small>{lowestMonth.month}</small>
              </div>

              <div className="monthly-highlight">
                <span className="monthly-highlight-label">
                  Months tracked
                </span>

                <strong>
                  {reportData.monthlyChartData.length}
                </strong>

                <small>
                  {reportData.monthlyChartData.length === 1
                    ? "month"
                    : "months"}
                </small>
              </div>
            </>
          );
        })()}
      </div>
    </>
  ) : (
    <p className="report-no-data">
      No monthly spending data is available for these filters.
    </p>
  )}
</section>
      </div>
    </main>
  );
}

export default Reports;