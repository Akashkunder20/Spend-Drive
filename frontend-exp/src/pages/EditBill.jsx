import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../services/api'
import './EditExpense.css'

function EditBill() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    dueDate: '',
    frequency: 'monthly',
    reminderDaysBefore: 3,
    notes: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBill = async () => {
      try {
        const token = localStorage.getItem('token')

        const response = await api.get(`/bills/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const bill = response.data.bill

        setFormData({
          title: bill.title,
          amount: bill.amount,
          category: bill.category,
          dueDate: bill.dueDate.split('T')[0],
          frequency: bill.frequency,
          reminderDaysBefore: bill.reminderDaysBefore,
          notes: bill.notes || ''
        })

      } catch (error) {
        setError(
          error.response?.data?.message ||
          'Failed to load bill'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchBill()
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
        `/bills/${id}`,
        {
          title: formData.title,
          amount: Number(formData.amount),
          category: formData.category,
          dueDate: formData.dueDate,
          frequency: formData.frequency,
          reminderDaysBefore: Number(formData.reminderDaysBefore),
          notes: formData.notes
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      navigate('/bills')

    } catch (error) {
      setError(
        error.response?.data?.message ||
        'Failed to update bill'
      )
    } finally {
      setSaving(false)
    }
  }

if (loading) {
  return (
    <div className="expense-editor-loading">
      <div className="expense-loader" />
      <span>Loading bill details…</span>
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
          onClick={() => navigate('/bills')}
        >
          ← Back to bills
        </button>

        <section className="expense-editor-card">
          <header className="expense-editor-header">
            <span className="editor-label">BILL REMINDER</span>
            <h1>Edit bill reminder</h1>
            <p>Keep your due dates and reminders accurate.</p>
          </header>

          {error && <div className="expense-editor-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="editor-field">
              <label htmlFor="title">Bill title</label>
              <input
                id="title"
                type="text"
                name="title"
                className="form-control"
                placeholder="For example, Netflix subscription"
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
                <label htmlFor="dueDate">Due date</label>
                <input
                  id="dueDate"
                  type="date"
                  name="dueDate"
                  className="form-control"
                  value={formData.dueDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="editor-field">
                <label htmlFor="frequency">Repeats</label>
                <select
                  id="frequency"
                  name="frequency"
                  className="form-select"
                  value={formData.frequency}
                  onChange={handleChange}
                  required
                >
                  <option value="once">One-time</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>

              <div className="editor-field">
                <label htmlFor="reminderDaysBefore">Remind me (days before)</label>
                <input
                  id="reminderDaysBefore"
                  type="number"
                  name="reminderDaysBefore"
                  className="form-control"
                  min="0"
                  max="30"
                  value={formData.reminderDaysBefore}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="editor-field">
              <label htmlFor="notes">
                Notes <span>Optional</span>
              </label>
              <textarea
                id="notes"
                name="notes"
                className="form-control"
                rows="4"
                placeholder="Add a short note about this bill…"
                value={formData.notes}
                onChange={handleChange}
              />
            </div>

            <footer className="editor-actions">
              <button
                type="button"
                className="cancel-expense-btn"
                onClick={() => navigate('/bills')}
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

export default EditBill