import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Expenses from './pages/Expenses'
import AddExpense from './pages/AddExpense'
import EditExpense from './pages/EditExpense'
import Reports from './pages/Reports'
import Profile from './pages/Profile'
import BillReminders from './pages/BillReminders'
import AddBill from './pages/AddBill'
import EditBill from './pages/EditBill'

import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Public pages */}

        <Route
          path="/"
          element={<Landing />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Protected pages */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/expenses"
          element={
            <ProtectedRoute>
              <Layout>
                <Expenses />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-expense"
          element={
            <ProtectedRoute>
              <Layout>
                <AddExpense />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-expense/:id"
          element={
            <ProtectedRoute>
              <Layout>
                <EditExpense />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Layout>
                <Reports />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Layout>
                <Profile />
              </Layout>
            </ProtectedRoute>
          }
        />
                <Route
          path="/bills"
          element={
            <ProtectedRoute>
              <Layout>
                <BillReminders />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-bill"
          element={
            <ProtectedRoute>
              <Layout>
                <AddBill />
              </Layout>
            </ProtectedRoute>
          }
        />
                <Route
          path="/edit-bill/:id"
          element={
            <ProtectedRoute>
              <Layout>
                <EditBill />
              </Layout>
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App