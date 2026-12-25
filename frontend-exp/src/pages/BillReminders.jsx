import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { formatCurrency, getUserCurrency } from "../utils/currency";
import "./BillReminders.css";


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

function BillReminders() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const currency = getUserCurrency();

  const fetchBills = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await api.get("/bills", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBills(response.data.bills || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bill reminders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, []);

  const activeBills = useMemo(
    () => bills.filter((bill) => bill.isActive),
    [bills]
  );

  const daysUntil = (dueDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return Math.round((due - today) / (1000 * 60 * 60 * 24));
  };

  const getUrgency = (days) => {
    if (days < 0) return "overdue";
    if (days <= 3) return "soon";
    return "upcoming";
  };

  const urgencyLabel = (days) => {
    if (days < 0) return `Overdue by ${Math.abs(days)}d`;
    if (days === 0) return "Due today";
    if (days === 1) return "Due tomorrow";
    return `In ${days} days`;
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const requestDelete = (id) => setConfirmDeleteId(id);
  const cancelDelete = () => setConfirmDeleteId(null);

  const confirmDelete = async () => {
    if (!confirmDeleteId) return;
    setDeleting(true);

    try {
      const token = localStorage.getItem("token");
      await api.delete(`/bills/${confirmDeleteId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBills((current) => current.filter((bill) => bill._id !== confirmDeleteId));
      setConfirmDeleteId(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete bill.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <main className="bills-page">
        <div className="bills-loader">
          <div className="loader-icon">🔔</div>
          <p>Gathering your bills...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="bills-page">
      <div className="bills-shell">
        <header className="bills-header">
          <div>
            <p className="bills-kicker">
              <span />
              BILL REMINDERS
            </p>
            <h1>Upcoming bills</h1>
            <p>Never miss a due date — you'll get an email before it's due.</p>
          </div>

          <Link to="/add-bill" className="bills-add-button">
            <span>+</span> Add bill
          </Link>
        </header>

        {error && (
          <div className="bills-error">
            <span>!</span>
            {error}
          </div>
        )}
        <section className="bills-help">
  <button
    type="button"
    className="bills-help-toggle"
    onClick={() => setShowHelp((prev) => !prev)}
    aria-expanded={showHelp}
  >
    <span className="bills-help-icon">?</span>
    <span>How bill reminders work</span>
    <span className="bills-help-chevron">{showHelp ? "−" : "+"}</span>
  </button>

  {showHelp && (
    <div className="bills-help-body">
      <div className="help-step">
        <span className="help-step-num">1</span>
        <div>
          <strong>Set a due date and repeat cycle</strong>
          <p>Choose one-time for a single payment, or weekly/monthly for bills that recur — like rent or a subscription.</p>
        </div>
      </div>

      <div className="help-step">
        <span className="help-step-num">2</span>
        <div>
          <strong>Choose how many days before to be reminded</strong>
          <p>E.g. setting 3 means you'll get an email starting 3 days before the due date, once a day, until the due date itself.</p>
        </div>
      </div>

      <div className="help-step">
        <span className="help-step-num">3</span>
        <div>
          <strong>We check every day at 10:00 AM</strong>
          <p>If today falls in your reminder window, you'll get an email automatically — no need to open the app.</p>
        </div>
      </div>

      <div className="help-step">
        <span className="help-step-num">4</span>
        <div>
          <strong>Recurring bills roll forward automatically</strong>
          <p>Once a monthly or weekly bill's due date passes, it jumps to the next cycle and starts reminding you again — no need to re-add it.</p>
        </div>
      </div>
            <div className="help-step">
        <span className="help-step-num">5</span>
        <div>
          <strong>Reminders go to your account email</strong>
          <p>Emails are sent to the address you registered with — check spam or promotions if it's your first one.</p>
        </div>
      </div>
            <p className="bills-help-footnote">
        Ready to try it? <Link to="/add-bill">Add your first bill →</Link>
      </p>
    </div>
    
  )}
</section>

        {activeBills.length === 0 ? (
          <section className="bills-empty">
            <div className="empty-symbol">🔔</div>
            <p className="bills-kicker">
              <span />
              ALL CAUGHT UP
            </p>
            <h2>No bills yet</h2>
            <p>Add a recurring bill so you never miss a payment.</p>
            <Link to="/add-bill">Add your first bill →</Link>
          </section>
        ) : (
          <div className="bills-grid">
            {activeBills
              .slice()
              .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
              .map((bill) => {
                const days = daysUntil(bill.dueDate);
                const urgency = getUrgency(days);

                return (
                 <article className={`bill-ticket bill-ticket--${urgency}`} key={bill._id}>
  <div className="ticket-stub">
    <span className="stub-month">
      {new Date(bill.dueDate).toLocaleDateString("en-IN", { month: "short" })}
    </span>
    <span className="stub-day">
      {new Date(bill.dueDate).getDate()}
    </span>
    <span className={`stub-urgency stub-urgency--${urgency}`}>
      {urgencyLabel(days)}
    </span>
  </div>

  <div className="ticket-perforation">
    {Array.from({ length: 14 }).map((_, i) => (
      <span key={i} />
    ))}
  </div>

  <div className="ticket-body">
    <div className="ticket-body-top">
      <span className="ticket-icon">{categoryIcons[bill.category] || "❋"}</span>
      <span className="category-tag">{bill.category || "Other"}</span>
    </div>

    <h3 className="ticket-title">{bill.title}</h3>

    <div className="ticket-amount-row">
      <strong>{formatCurrency(bill.amount, currency)}</strong>
      <span className="ticket-frequency">
        {bill.frequency === "once" ? "One-time" : bill.frequency}
      </span>
    </div>

    {bill.notes && <p className="ticket-notes">{bill.notes}</p>}

    <div className="ticket-actions">
      <Link to={`/edit-bill/${bill._id}`} className="edit-action" aria-label={`Edit ${bill.title}`}>
        Edit
      </Link>
      <button
        type="button"
        className="delete-action"
        onClick={() => requestDelete(bill._id)}
        aria-label={`Delete ${bill.title}`}
      >
        Delete
      </button>
    </div>
  </div>
</article>
                );
              })}
          </div>
        )}
      </div>

      {confirmDeleteId && (
        <div className="confirm-overlay" onClick={cancelDelete}>
          <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="confirm-icon">!</div>
            <h3>Delete this bill reminder?</h3>
            <p>You'll stop getting emails for it. This can't be undone.</p>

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

export default BillReminders;