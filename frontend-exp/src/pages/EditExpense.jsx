import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../services/api'
import './EditExpense.css'

function EditExpense() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    date: '',
    paymentMethod: '',
    description: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await api.get(`/expenses/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const expense = response.data.expense

        setFormData({
          title: expense.title,
          amount: expense.amount,
          category: expense.category,
          date: expense.date.split('T')[0],
          paymentMethod: expense.paymentMethod,
          description: expense.description || ''
        })

      } catch (error) {
        setError(
          error.response?.data?.message ||
          'Failed to load expense'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchExpense()
  }, [id])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setSaving(true)
    setError('')

    try {
      const token = localStorage.getItem('token')

      await api.put(
        `/expenses/${id}`,
        {
          title: formData.title,
          amount: Number(formData.amount),
          category: formData.category,
          date: formData.date,
          paymentMethod: formData.paymentMethod,
          description: formData.description
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      navigate('/expenses')

    } catch (error) {
      setError(
        error.response?.data?.message ||
        'Failed to update expense'
      )
    } finally {
      setSaving(false)
    }
  }

if (loading) {
  return (
    <div className="expense-editor-loading">
      <div className="expense-loader" />
      <span>Loading expense details…</span>
    </div>
  )
}

return (
  <main className="expense-editor-page">
    <div className="container">
      <div className="expense-editor-wrap">
        <button
          type="button"
          className="back-to-expenses"
          onClick={() => navigate('/expenses')}
        >
          ← Back to expenses
        </button>

        <section className="expense-editor-card">
          <header className="expense-editor-header">
            <span className="editor-label">EXPENSE MANAGEMENT</span>
            <h1>Edit expense</h1>
            <p>Keep your spending records accurate and organised.</p>
          </header>

          {error && <div className="expense-editor-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="editor-field">
              <label htmlFor="title">Expense title</label>
              <input
                id="title"
                type="text"
                name="title"
                className="form-control"
                placeholder="For example, Grocery shopping"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="editor-grid">
              <div className="editor-field">
                <label htmlFor="amount">Amount</label>
                <div className="amount-input">
                  <span>₹</span>
                  <input
                    id="amount"
                    type="number"
                    name="amount"
                    className="form-control"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="editor-field">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  name="category"
                  className="form-select"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  <option value="Food">Food</option>
                  <option value="Transport">Transport</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Bills">Bills</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Health">Health</option>
                  <option value="Education">Education</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="editor-field">
                <label htmlFor="date">Date</label>
                <input
                  id="date"
                  type="date"
                  name="date"
                  className="form-control"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="editor-field">
                <label htmlFor="paymentMethod">Payment method</label>
                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  className="form-select"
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
              </div>
            </div>

            <div className="editor-field">
              <label htmlFor="description">
                Description <span>Optional</span>
              </label>
              <textarea
                id="description"
                name="description"
                className="form-control"
                rows="4"
                placeholder="Add a short note about this expense…"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <footer className="editor-actions">
              <button
                type="button"
                className="cancel-expense-btn"
                onClick={() => navigate('/expenses')}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="save-expense-btn"
                disabled={saving}
              >
                {saving ? 'Saving changes…' : 'Save changes'}
              </button>
            </footer>
          </form>
        </section>
      </div>
    </div>
  </main>
)
}

export default EditExpense