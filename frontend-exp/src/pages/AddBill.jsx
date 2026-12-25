import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./AddBill.css";

const categories = [
  { name: "Food", icon: "🍜" },
  { name: "Transport", icon: "🚕" },
  { name: "Shopping", icon: "🛍️" },
  { name: "Bills", icon: "⚡" },
  { name: "Entertainment", icon: "🎬" },
  { name: "Health", icon: "💊" },
  { name: "Education", icon: "📚" },
  { name: "Other", icon: "◌" },
];

function AddBill() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    dueDate: "",
    frequency: "monthly",
    reminderDaysBefore: 3,
    notes: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const selectCategory = (category) => {
    setFormData((previous) => ({ ...previous, category }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/bills",
        {
          ...formData,
          amount: Number(formData.amount),
          reminderDaysBefore: Number(formData.reminderDaysBefore),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccess("Bill reminder added!");

      setFormData({
        title: "",
        amount: "",
        category: "",
        dueDate: "",
        frequency: "monthly",
        reminderDaysBefore: 3,
        notes: "",
      });

      setTimeout(() => navigate("/bills"), 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add bill reminder.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="add-bill-page">
      <div className="add-bill-shell">
        <header className="add-bill-header">
          <button
            type="button"
            className="back-button"
            onClick={() => navigate("/bills")}
          >
            ← Back to bills
          </button>

          <p className="add-page-label">NEW REMINDER</p>
          <h1>Set a bill reminder.</h1>
          <p>We'll email you before it's due, so nothing sneaks up on you.</p>
        </header>

        <div className="add-bill-layout">
          <aside className="add-bill-aside">
            <div className="aside-top-icon">🔔</div>
            <p className="aside-label">BILL REMINDER</p>
            <h2>Stay ahead of due dates.</h2>
            <p className="aside-description">
              Set it once for recurring bills — we'll keep reminding you every cycle.
            </p>

            <div className="aside-tip">
              <span>☼</span>
              <p>Tip: Set the reminder a few days before the due date so you have time to pay.</p>
            </div>

            <div className="aside-decoration one" />
            <div className="aside-decoration two" />
          </aside>

          <section className="add-bill-form-card">
            <div className="form-card-heading">
              <div>
                <p className="add-page-label">BILL DETAILS</p>
                <h2>Tell us about it</h2>
              </div>
              <span className="form-heading-icon">✎</span>
            </div>

            {error && (
              <div className="form-alert error-alert">
                <span>!</span>
                {error}
              </div>
            )}

            {success && (
              <div className="form-alert success-alert">
                <span>✓</span>
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="add-form-grid">
                <label className="add-field full-field">
                  What's the bill for?
                  <input
                    type="text"
                    name="title"
                    placeholder="e.g. Netflix subscription"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="add-field">
                  Amount
                  <div className="amount-field">
                    <span>₹</span>
                    <input
                      type="number"
                      name="amount"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      value={formData.amount}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </label>

                <label className="add-field">
                  Due date
                  <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                    required
                  />
                </label>

                <div className="add-field full-field">
                  <span className="field-title">Choose a category</span>
                  <div className="category-choices">
                    {categories.map((category) => (
                      <button
                        type="button"
                        key={category.name}
                        className={formData.category === category.name ? "selected" : ""}
                        onClick={() => selectCategory(category.name)}
                      >
                        <span>{category.icon}</span>
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="add-field">
                  Repeats
                  <select
                    name="frequency"
                    value={formData.frequency}
                    onChange={handleChange}
                  >
                    <option value="once">One-time</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </label>

                <label className="add-field">
                  Remind me (days before)
                  <input
                    type="number"
                    name="reminderDaysBefore"
                    min="0"
                    max="30"
                    value={formData.reminderDaysBefore}
                    onChange={handleChange}
                  />
                </label>

                <label className="add-field full-field">
                  A small note <em>(optional)</em>
                  <textarea
                    name="notes"
                    rows="3"
                    placeholder="Anything helpful to remember..."
                    value={formData.notes}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div className="add-form-actions">
                <button
                  type="button"
                  className="cancel-expense-button"
                  onClick={() => navigate("/bills")}
                >
                  Cancel
                </button>

                <button type="submit" className="save-expense-button" disabled={loading}>
                  {loading ? "Saving..." : "Save reminder →"}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}

export default AddBill;