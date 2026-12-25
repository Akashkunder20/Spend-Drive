import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import {
  formatCurrency,
  getUserCurrency
} from "../utils/currency";
import "./Dashboard.css";

const categoryIcons = {
  Food: "🍜",
  Foodie: "🍜",
  Transport: "🚕",
  Shopping: "🛍️",
  Bills: "⚡",
  Entertainment: "🎬",
  Health: "💊",
  Education: "📚",
  Travel: "✈️",
  Other: "✨",
};

const categoryColors = [
  "#8b7cf6",
  "#f59e8b",
  "#60a5fa",
  "#f4b860",
  "#ec80a7",
  "#4fb99f",
];

// function formatCurrency(amount) {
//   return Number(amount || 0).toLocaleString("en-IN", {
//     style: "currency",
//     currency: "INR",
//     maximumFractionDigits: 0,
//   });
// }

function getCategoryIcon(category) {
  return categoryIcons[category] || "✨";
}

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/expenses", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setExpenses(response.data.expenses || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "We could not load your dashboard."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchExpenses();
  }, []);

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  }, []);

  const dashboardData = useMemo(() => {
    const totalExpenses = expenses.reduce(
      (total, expense) => total + Number(expense.amount || 0),
      0
    );

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthlyExpenses = expenses.filter((expense) => {
      const expenseDate = new Date(expense.date);

      return (
        expenseDate.getMonth() === currentMonth &&
        expenseDate.getFullYear() === currentYear
      );
    });

    const thisMonthTotal = monthlyExpenses.reduce(
      (total, expense) => total + Number(expense.amount || 0),
      0
    );

    const averageExpense =
      expenses.length > 0 ? totalExpenses / expenses.length : 0;

    const categoryTotals = expenses.reduce((result, expense) => {
      const category = expense.category || "Other";
      result[category] = (result[category] || 0) + Number(expense.amount || 0);
      return result;
    }, {});

    const topCategories = Object.entries(categoryTotals)
      .map(([name, amount]) => ({
        name,
        amount,
        percentage: totalExpenses
          ? Math.round((amount / totalExpenses) * 100)
          : 0,
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 4);

    return {
      totalExpenses,
      thisMonthTotal,
      averageExpense,
      recentExpenses: [...expenses]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5),
      topCategories,
    };
  }, [expenses]);

  const monthName = new Date().toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  if (loading) {
    return (
      <main className="dashboard-page">
        <div className="dashboard-loader">
          <div className="loader-orb"></div>
          <p>Preparing your money story...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-shell">
        <header className="dashboard-header">
          <div>
            <p className="dashboard-kicker">
              <span />
              PERSONAL FINANCE
            </p>

            <h1>
              Hello, {user.name?.split(" ")[0] || "there"} <span></span>
            </h1>

            <p className="dashboard-subtitle">
              Here is a gentle look at where your money is going.
            </p>
          </div>

          <div className="header-actions">
            <div className="month-pill">🗓️ {monthName}</div>

            <Link to="/add-expense" className="add-expense-button">
              <span>+</span> Add expense
            </Link>
          </div>
        </header>

        {error && (
          <div className="soft-alert">
            <span>!</span>
            {error}
          </div>
        )}

        <section className="overview-grid">
          <article className="balance-card">
            <div className="balance-card-top">
              <div>
                <p className="card-label">Total expenses</p>
               <h2>
  {formatCurrency(
    dashboardData.totalExpenses,
    getUserCurrency()
  )}
</h2>
              </div>
              <div className="balance-icon">◌</div>
            </div>

            <div className="balance-card-bottom">
              <span className="trend-pill">↗ All time activity</span>
              <span>{expenses.length} transactions</span>
            </div>

            <div className="balance-decoration decoration-one" />
            <div className="balance-decoration decoration-two" />
          </article>

          <article className="stat-card peach-card">
            <div className="stat-icon">☀</div>
            <p>This month</p>
           <h3>
  {formatCurrency(
    dashboardData.thisMonthTotal,
    getUserCurrency()
  )}
</h3>
            <span>Spent in {monthName.split(" ")[0]}</span>
          </article>

          <article className="stat-card blue-card">
            <div className="stat-icon">◈</div>
            <p>Average expense</p>
           <h3>
  {formatCurrency(
    dashboardData.averageExpense,
    getUserCurrency()
  )}
</h3>
            <span>Per transaction</span>
          </article>
        </section>

        <section className="content-grid">
          <article className="recent-card">
            <div className="section-heading">
              <div>
                <p className="section-eyebrow">YOUR ACTIVITY</p>
                <h2>Recent expenses</h2>
              </div>

              <Link to="/expenses" className="view-all-link">
                View all <span>→</span>
              </Link>
            </div>

            {dashboardData.recentExpenses.length === 0 ? (
              <div className="empty-expenses">
                <div className="empty-icon">☁</div>
                <h3>Your space is beautifully empty</h3>
                <p>Start tracking your small everyday moments.</p>
                <Link to="/add-expense">Add your first expense</Link>
              </div>
            ) : (
              <div className="expense-list">
                {dashboardData.recentExpenses.map((expense, index) => (
                  <div className="expense-row" key={expense._id}>
                    <div
                      className="expense-category-icon"
                      style={{
                        backgroundColor: `${categoryColors[index % 6]}20`,
                      }}
                    >
                      {getCategoryIcon(expense.category)}
                    </div>

                    <div className="expense-main-info">
                      <h3>{expense.title}</h3>
                      <p>
                        {expense.category || "Other"} ·{" "}
                        {new Date(expense.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                   <div className="expense-amount">
  −{formatCurrency(expense.amount, getUserCurrency())}
</div>
                  </div>
                ))}
              </div>
            )}
          </article>

          <aside className="category-card">
            <div className="section-heading">
              <div>
                <p className="section-eyebrow">SPENDING STYLE</p>
                <h2>By category</h2>
              </div>
              <span className="category-card-icon">◔</span>
            </div>

            {dashboardData.topCategories.length === 0 ? (
              <div className="category-empty">
                Your category insights will appear here.
              </div>
            ) : (
              <div className="category-list">
                {dashboardData.topCategories.map((category, index) => (
                  <div className="category-item" key={category.name}>
                    <div className="category-item-top">
                      <span className="category-name">
                        <span className="category-dot">
                          {getCategoryIcon(category.name)}
                        </span>
                        {category.name}
                      </span>

                    <strong>
  {formatCurrency(category.amount, getUserCurrency())}
</strong>
                    </div>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${category.percentage}%`,
                          backgroundColor: categoryColors[index % 6],
                        }}
                      />
                    </div>

                    <span className="category-percentage">
                      {category.percentage}% of your spending
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mindful-note">
              <span></span>
              <p>
                Every expense tells a story. Keep noticing the little things.
              </p>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}

export default Dashboard;