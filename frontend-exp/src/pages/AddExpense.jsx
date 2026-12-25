import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./AddExpense.css";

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

function AddExpense() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    date: new Date().toISOString().split("T")[0],
    paymentMethod: "",
    description: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
 const [loading, setLoading] = useState(false);
const [attachment, setAttachment] = useState(null);

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleAttachmentChange = (event) => {
  const file = event.target.files[0];

  if (!file) {
    setAttachment(null);
    return;
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/pdf",
  ];

  if (!allowedTypes.includes(file.type)) {
    setError("Only JPG, PNG, WEBP and PDF files are allowed.");
    event.target.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    setError("File size must be less than 5 MB.");
    event.target.value = "";
    return;
  }

  setError("");
  setAttachment(file);
};
  const selectCategory = (category) => {
    setFormData((previous) => ({
      ...previous,
      category,
    }));
  };

 const handleSubmit = async (event) => {
  event.preventDefault();

  setError("");
  setSuccess("");
  setLoading(true);

  try {
    const token = localStorage.getItem("token");

    // Create FormData
    const data = new FormData();

    data.append("title", formData.title);
    data.append("amount", formData.amount);
    data.append("category", formData.category);
    data.append("date", formData.date);
    data.append("paymentMethod", formData.paymentMethod);
    data.append("description", formData.description);

    // Add attachment if selected
    if (attachment) {
      data.append("attachment", attachment);
    }

    await api.post(
      "/expenses",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setSuccess("Expense added successfully!");

setFormData({
  title: "",
  amount: "",
  category: "",
  date: new Date().toISOString().split("T")[0],
  paymentMethod: "",
  description: "",
});

    // Clear selected attachment
    setAttachment(null);

    setTimeout(() => navigate("/expenses"), 1000);

  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Failed to add expense."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="add-expense-page">
      <div className="add-expense-shell">
        <header className="add-expense-header">
          <button
            type="button"
            className="back-button"
            onClick={() => navigate("/expenses")}
          >
            ← Back to expenses
          </button>

          <p className="add-page-label">NEW TRANSACTION</p>
          <h1>Record a little moment.</h1>
          <p>Every detail helps you understand your spending better.</p>
        </header>

        <div className="add-expense-layout">
          <aside className="add-expense-aside">
            <div className="aside-top-icon">₹</div>
            <p className="aside-label">SPENDING NOTE</p>
            <h2>Make your money feel more intentional.</h2>
            <p className="aside-description">
              Recording everyday expenses is a small habit that builds a clearer
              financial picture.
            </p>

            <div className="aside-tip">
              <span>☼</span>
              <p>Tip: Add a short note so future-you remembers this expense.</p>
            </div>

            <div className="aside-decoration one" />
            <div className="aside-decoration two" />
          </aside>

          <section className="add-expense-form-card">
            <div className="form-card-heading">
              <div>
                <p className="add-page-label">EXPENSE DETAILS</p>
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
                  What did you spend on?
                  <input
                    type="text"
                    name="title"
                    placeholder="e.g. Weekend groceries"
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
                  Date
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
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
                        className={
                          formData.category === category.name ? "selected" : ""
                        }
                        onClick={() => selectCategory(category.name)}
                      >
                        <span>{category.icon}</span>
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="add-field full-field">
                  Payment method
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select payment method</option>
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Debit Card">Debit Card</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </label>
                <div className="add-field full-field">
  <span className="field-title">
    Attach bill or receipt <em>(optional)</em>
  </span>

  <input
    type="file"
    accept=".jpg,.jpeg,.png,.webp,.pdf"
    onChange={handleAttachmentChange}
  />

  <small>
    JPG, PNG, WEBP or PDF · Maximum 5 MB
  </small>

  {attachment && (
    <div className="attachment-selected">
      📎 {attachment.name}
    </div>
  )}
</div>

                <label className="add-field full-field">
                  A small note <em>(optional)</em>
                  <textarea
                    name="description"
                    rows="3"
                    placeholder="Anything helpful to remember about this..."
                    value={formData.description}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div className="add-form-actions">
                <button
                  type="button"
                  className="cancel-expense-button"
                  onClick={() => navigate("/expenses")}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-expense-button"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save expense →"}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}

export default AddExpense;