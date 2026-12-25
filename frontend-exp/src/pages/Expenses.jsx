import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import {
  formatCurrency,
  getUserCurrency,
} from "../utils/currency";
import "./Expenses.css";
import { getAttachmentUrl } from "../utils/attachment";

const categoryIcons = {
  Food: "🍜",
  Transport: "🚕",
  Shopping: "🛍️",
  Bills: "⚡",
  Entertainment: "🎬",
  Health: "💊",
  Education: "📚",
  Travel: "✈️",
  Other: "❋",
};

const categoryColors = [
  "#8374d6",
  "#ef9a85",
  "#65a5e9",
  "#efb45b",
  "#e980a8",
  "#50b69d",
];

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const currency = getUserCurrency();

  const fetchExpenses = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/expenses", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setExpenses(response.data.expenses || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load expenses.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const categories = useMemo(() => {
    const expenseCategories = expenses
      .map((expense) => expense.category)
      .filter(Boolean);

    return ["All", ...new Set(expenseCategories)];
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const matchesSearch =
        expense.title?.toLowerCase().includes(search.toLowerCase()) ||
        expense.category?.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || expense.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [expenses, search, selectedCategory]);

  const totalShown = filteredExpenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );
  const requestDelete = (id) => {
    setConfirmDeleteId(id);
  };

  const cancelDelete = () => {
    setConfirmDeleteId(null);
  };

  const confirmDelete = async () => {
    if (!confirmDeleteId) return;

    setDeleting(true);

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/expenses/${confirmDeleteId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setExpenses((currentExpenses) =>
        currentExpenses.filter((expense) => expense._id !== confirmDeleteId)
      );
      setConfirmDeleteId(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete expense.");
    } finally {
      setDeleting(false);
    }
  };
 

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const getCategoryIcon = (category) => categoryIcons[category] || "❋";

  if (loading) {
    return (
      <main className="expenses-page">
        <div className="expenses-loader">
          <div className="loader-icon">❋</div>
          <p>Gathering your expenses...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="expenses-page">
      <div className="expenses-shell">
        <header className="expenses-header">
          <div>
            <p className="expenses-kicker">
              <span />
              EXPENSE JOURNAL
            </p>
            <h1>My expenses</h1>
            <p>View, organize, and manage every spending moment.</p>
          </div>

          <Link to="/add-expense" className="expenses-add-button">
            <span>+</span> Add expense
          </Link>
        </header>

        {error && (
          <div className="expenses-error">
            <span>!</span>
            {error}
          </div>
        )}

        <section className="expenses-toolbar">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search expenses..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="filter-tabs">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={selectedCategory === category ? "active" : ""}
                onClick={() => setSelectedCategory(category)}
              >
                {category === "All" ? "All expenses" : category}
              </button>
            ))}
          </div>
        </section>

        {expenses.length === 0 ? (
          <section className="expenses-empty">
            <div className="empty-symbol">☁</div>
            <p className="expenses-kicker">
              <span />
              A FRESH START
            </p>
            <h2>No expenses yet</h2>
            <p>Start tracking the little things that matter.</p>
            <Link to="/add-expense">Add your first expense →</Link>
          </section>
        ) : (
          <>
            <div className="expenses-summary">
              <div>
                <p>Showing {filteredExpenses.length} expenses</p>
               <h2>{formatCurrency(totalShown, currency)}</h2>
              </div>

           <div className="summary-orb">
  {currency === "INR"
    ? "₹"
    : currency === "USD"
    ? "$"
    : currency === "EUR"
    ? "€"
    : "£"}
</div>
            </div>

            {filteredExpenses.length === 0 ? (
              <div className="no-results">
                <div>⌕</div>
                <h3>No matching expenses</h3>
                <p>Try another search term or category.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <section className="expense-table-card">
                <div className="expense-table-head">
                  <span>Expense</span>
                  <span>Category</span>
                  <span>Date</span>
                  <span>Payment</span>
                   <span>Attachment</span>
                  <span className="amount-heading">Amount</span>
                  <span />
                </div>

                <div className="expense-table-body">
                  {filteredExpenses.map((expense, index) => (
                    <article className="expense-list-row" key={expense._id}>
                      <div className="list-expense-name">
                        <span
                          className="list-expense-icon"
                          style={{
                            backgroundColor: `${
                              categoryColors[index % categoryColors.length]
                            }20`,
                          }}
                        >
                          {getCategoryIcon(expense.category)}
                        </span>

                        <div>
                          <h3>{expense.title}</h3>
                          <p>{expense.description || "No note added"}</p>
                        </div>
                      </div>

                      <div>
                        <span className="category-tag">
                          {expense.category || "Other"}
                        </span>
                      </div>

                      <p className="row-date">{formatDate(expense.date)}</p>

                     <p className="payment-method">
  {expense.paymentMethod || "Not specified"}
</p>

<div className="exp-attachment-cell">
  {getAttachmentUrl(expense.attachment) ? (
    <button
      type="button"
      className="exp-attachment-btn"
      onClick={() =>
        window.open(getAttachmentUrl(expense.attachment), "_blank", "noopener,noreferrer")
      }
      aria-label={`View attachment for ${expense.title}`}
      title={expense.attachment.fileName}
    >
      {expense.attachment.fileType === "application/pdf" ? "📄" : "🖼️"}
      <span className="exp-attachment-name">{expense.attachment.fileName}</span>
    </button>
  ) : (
    <span className="exp-attachment-none">—</span>
  )}
</div>

<strong className="row-amount">
  −{formatCurrency(expense.amount, currency)}
</strong>

                      <div className="row-actions">
                        <Link
                          to={`/edit-expense/${expense._id}`}
                          className="edit-action"
                          aria-label={`Edit ${expense.title}`}
                        >
                          Edit
                        </Link>

                        <button
                          type="button"
                          className="delete-action"
                         onClick={() => requestDelete(expense._id)}
                          aria-label={`Delete ${expense.title}`}
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
           </div>

      {confirmDeleteId && (
        <div className="confirm-overlay" onClick={cancelDelete}>
          <div
            className="confirm-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="confirm-icon">!</div>
            <h3>Delete this expense?</h3>
            <p>This action can't be undone.</p>

            <div className="confirm-actions">
              <button
                type="button"
                className="confirm-cancel"
                onClick={cancelDelete}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="confirm-delete"
                onClick={confirmDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Expenses;