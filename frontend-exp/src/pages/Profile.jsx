import { useEffect, useState } from "react";
import api from "../services/api";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [currency, setCurrency] = useState("INR");

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalExpenses, setTotalExpenses] = useState(0);

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const profile = response.data.user;

        setUser(profile);
        setName(profile.name || "");
        setPhone(profile.phone || "");
        setCurrency(profile.currency || "INR");
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  useEffect(() => {
    const fetchExpenseCount = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/expenses", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setTotalExpenses((response.data.expenses || []).length);
      } catch (err) {
        console.error("Failed to load expenses:", err);
      }
    };

    fetchExpenseCount();
  }, []);

  const resetPasswordModal = () => {
    setShowPasswordForm(false);
    setPasswordError("");
    setPasswordMessage("");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const openPasswordModal = () => {
    setShowPasswordForm(true);
    setPasswordError("");
    setPasswordMessage("");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleSave = async (event) => {
    event.preventDefault();

    try {
      setError("");

      const token = localStorage.getItem("token");

      const response = await api.put(
        "/users/profile",
        { name, phone, currency },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setUser(response.data.user);

      localStorage.setItem("user", JSON.stringify(response.data.user));
      window.dispatchEvent(new Event("userUpdated"));

      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save preferences.");
    }
  };

  const handleChangePassword = async (event) => {
    event.preventDefault();

    setPasswordError("");
    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }

    try {
      setChangingPassword(true);

      const token = localStorage.getItem("token");

      const response = await api.put(
        "/users/change-password",
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setPasswordMessage(
        response.data.message || "Your password was changed successfully."
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        resetPasswordModal();
      }, 2300);
    } catch (err) {
      setPasswordError(
        err.response?.data?.message || "Failed to change password."
      );
    } finally {
      setChangingPassword(false);
    }
  };

  if (loading) {
    return (
      <main className="profile-page">
        <div className="profile-loading">
          <div className="profile-loading-orb">◌</div>
          <p>Preparing your profile...</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="profile-page">
        <div className="profile-shell">
          <div className="profile-error-message">
            {error || "Unable to load profile."}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <div className="profile-shell">
        <header className="profile-header">
          <div>
            <p className="profile-label">MY SPACE</p>
            <h1>Profile & preferences</h1>
            <p>Keep your account details and settings feeling like you.</p>
          </div>

          <div className="profile-header-flower">✿</div>
        </header>

        {error && <div className="profile-error-message">{error}</div>}

        <section className="profile-hero">
          <div className="profile-avatar">
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>

          <div className="profile-hero-content">
            <p className="profile-label">WELCOME BACK</p>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>

          <div className="profile-membership">
            <span>MEMBER SINCE</span>
            <strong>
              {user.createdAt
                ? new Date(user.createdAt).toLocaleString("en-IN", {
                    month: "long",
                    year: "numeric",
                  })
                : "Unknown"}
            </strong>
          </div>

          <div className="hero-shape one" />
          <div className="hero-shape two" />
        </section>

        <div className="profile-main-grid">
          <section className="profile-details-card">
            <div className="card-title-row">
              <div>
                <p className="profile-label">ACCOUNT DETAILS</p>
                <h2>Personal information</h2>
              </div>
              <span className="card-title-icon">♡</span>
            </div>

            {saved && (
              <div className="profile-success-message">
                <span>✓</span>
                Your preferences have been saved.
              </div>
            )}

            <form onSubmit={handleSave}>
              <div className="profile-form-grid">
                <label className="profile-field">
                  Full name
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your full name"
                  />
                  <small>This is linked to your account.</small>
                </label>

                <label className="profile-field">
                  Email address
                  <input type="email" value={user.email || ""} readOnly />
                  <small>This is linked to your account.</small>
                </label>

                <label className="profile-field">
                  Phone number
                  <input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                  />
                </label>

                <label className="profile-field">
                  Default currency
                  <select
                    value={currency}
                    onChange={(event) => setCurrency(event.target.value)}
                  >
                    <option value="INR">Indian Rupee (₹)</option>
                    <option value="USD">US Dollar ($)</option>
                    <option value="EUR">Euro (€)</option>
                    <option value="GBP">British Pound (£)</option>
                  </select>
                </label>
              </div>

              <button type="submit" className="profile-save-button">
                Save preferences →
              </button>
            </form>
          </section>

          <aside className="profile-summary-card">
            <p className="profile-label">YOUR JOURNEY</p>
            <h2>A small overview</h2>

            <div className="profile-stat">
              <div className="profile-stat-icon coral-icon">◌</div>
              <div>
                <span>Expenses recorded</span>
                <strong>{totalExpenses}</strong>
              </div>
            </div>

            <div className="profile-stat">
              <div className="profile-stat-icon mint-icon">₹</div>
              <div>
                <span>Preferred currency</span>
                <strong>{currency}</strong>
              </div>
            </div>

            <div className="profile-quote">
              <span>&ldquo;</span>
              <p>Small choices create meaningful financial habits.</p>
            </div>
          </aside>
        </div>

        <section className="security-card">
          <div className="security-icon">⌘</div>

          <div className="security-text">
            <p className="profile-label">ACCOUNT SAFETY</p>
            <h2>Security settings</h2>
            <p>Keep your account safe by using a strong, unique password.</p>
          </div>

          <button
            type="button"
            className="password-button"
            onClick={openPasswordModal}
          >
            Change password
          </button>
        </section>

        {showPasswordForm && (
          <div
            className="password-modal-overlay"
            onClick={resetPasswordModal}
            role="presentation"
          >
            <div
              className="password-modal"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="change-password-title"
            >
              {!passwordMessage ? (
                <>
                  <div className="password-modal-header">
                    <div>
                      <p className="profile-label">ACCOUNT SAFETY</p>
                      <h2 id="change-password-title">Change password</h2>
                    </div>

                    <button
                      type="button"
                      className="password-modal-close"
                      onClick={resetPasswordModal}
                      aria-label="Close password form"
                    >
                      ×
                    </button>
                  </div>

                  <p className="password-modal-description">
                    Update your password to keep your account secure.
                  </p>

                  {passwordError && (
                    <div className="profile-error-message">
                      {passwordError}
                    </div>
                  )}

                  <form onSubmit={handleChangePassword}>
                    <label className="profile-field">
                      Current password
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(event) =>
                          setCurrentPassword(event.target.value)
                        }
                        placeholder="Enter current password"
                        autoComplete="current-password"
                      />
                    </label>

                    <label className="profile-field">
                      New password
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(event) => setNewPassword(event.target.value)}
                        placeholder="Enter new password"
                        autoComplete="new-password"
                      />
                      <small>Use at least 6 characters.</small>
                    </label>

                    <label className="profile-field">
                      Confirm new password
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(event) =>
                          setConfirmPassword(event.target.value)
                        }
                        placeholder="Confirm new password"
                        autoComplete="new-password"
                      />
                    </label>

                    <div className="password-modal-actions">
                      <button
                        type="button"
                        className="password-cancel-button"
                        onClick={resetPasswordModal}
                        disabled={changingPassword}
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        className="profile-save-button"
                        disabled={changingPassword}
                      >
                        {changingPassword ? "Updating..." : "Update password →"}
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="password-success-state">
                  <div className="success-circle">
                    <span>✓</span>
                  </div>

                  <h3>Password updated!</h3>

                  <p>
                    Your password has been changed successfully. Your account is
                    now secure.
                  </p>

                  <div className="success-closing-note">
                    Closing automatically...
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Profile;