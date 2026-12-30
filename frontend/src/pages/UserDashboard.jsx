
import { useEffect, useMemo, useState } from "react";
import "./UserDashboard.css";

const API = "https://store-rating-backend-3bka.onrender.com/api";

const DEMO_STORES = [
  {
    id: 101,
    name: "TechZone Electronics",
    email: "techzone@example.com",
    address: "FC Road, Pune, Maharashtra",
    overall_rating: 4.8,
    my_rating: 5,
  },
  {
    id: 102,
    name: "FreshMart Supermarket",
    email: "freshmart@example.com",
    address: "Baner, Pune, Maharashtra",
    overall_rating: 4.5,
    my_rating: 4,
  },
  {
    id: 103,
    name: "StyleHub Fashion",
    email: "stylehub@example.com",
    address: "Hinjewadi, Pune, Maharashtra",
    overall_rating: 4.2,
    my_rating: 0,
  },
  {
    id: 104,
    name: "Cafe Aroma",
    email: "cafe@example.com",
    address: "Kothrud, Pune, Maharashtra",
    overall_rating: 4.6,
    my_rating: 5,
  },
];

const DEMO_RATINGS = [
  {
    store_id: 101,
    name: "TechZone Electronics",
    email: "techzone@example.com",
    address: "FC Road, Pune, Maharashtra",
    overall_rating: 4.8,
    rating: 5,
  },
  {
    store_id: 102,
    name: "FreshMart Supermarket",
    email: "freshmart@example.com",
    address: "Baner, Pune, Maharashtra",
    overall_rating: 4.5,
    rating: 4,
  },
  {
    store_id: 104,
    name: "Cafe Aroma",
    email: "cafe@example.com",
    address: "Kothrud, Pune, Maharashtra",
    overall_rating: 4.6,
    rating: 5,
  },
];

function readUser(demoMode) {
  if (demoMode) {
    return {
      name: "Demo Customer",
      email: "demo.customer@example.com",
      address: "Pune, Maharashtra",
    };
  }

  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    return {};
  }
}

function UserDashboard({ demoMode = false, onLogout }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [stores, setStores] = useState([]);
  const [myRatings, setMyRatings] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [loading, setLoading] = useState(false);
  const [ratingsLoading, setRatingsLoading] = useState(false);
  const [ratingLoading, setRatingLoading] = useState(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [user, setUser] = useState(() => readUser(demoMode));

  const [profile, setProfile] = useState({
    name: user.name || "",
    email: user.email || "",
    address: user.address || "",
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const token = localStorage.getItem("token");

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const authHeaders = () => ({
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  });

  const fetchStores = async () => {
    if (demoMode) {
      const filtered = DEMO_STORES.filter((store) => {
        const query = search.toLowerCase();

        return (
          store.name.toLowerCase().includes(query) ||
          store.email.toLowerCase().includes(query) ||
          store.address.toLowerCase().includes(query)
        );
      });

      setStores(filtered);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API}/stores?search=${encodeURIComponent(search)}`,
        { headers: authHeaders() }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load stores");
      }

      setStores(data.stores || []);
    } catch (error) {
      showMessage(error.message || "Server connection failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchMyRatings = async () => {
    if (demoMode) {
      setMyRatings(DEMO_RATINGS);
      setRatingsLoading(false);
      return;
    }

    try {
      setRatingsLoading(true);

      const response = await fetch(`${API}/ratings/mine`, {
        headers: authHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load your ratings");
      }

      setMyRatings(data.ratings || []);
    } catch (error) {
      showMessage(error.message || "Could not load your ratings", "error");
    } finally {
      setRatingsLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab !== "dashboard" && activeTab !== "browse") return;

    const timer = setTimeout(fetchStores, 250);

    return () => clearTimeout(timer);
  }, [search, activeTab, demoMode]);

  useEffect(() => {
    if (activeTab === "myRatings") {
      fetchMyRatings();
    }
  }, [activeTab, demoMode]);

  useEffect(() => {
    setProfile({
      name: user.name || "",
      email: user.email || "",
      address: user.address || "",
    });
  }, [user]);

  const submitRating = async (storeId, rating) => {
    if (demoMode) {
      showMessage("Demo Mode: Rating submission is disabled.", "error");
      return;
    }

    try {
      setRatingLoading(`${storeId}-${rating}`);

      const response = await fetch(`${API}/ratings`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ store_id: storeId, rating }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit rating");
      }

      showMessage(data.message || "Rating saved successfully");

      await fetchStores();

      if (activeTab === "myRatings") {
        await fetchMyRatings();
      }
    } catch (error) {
      showMessage(error.message || "Server connection failed", "error");
    } finally {
      setRatingLoading(null);
    }
  };

  const saveProfile = async (event) => {
    event.preventDefault();

    if (demoMode) {
      showMessage("Demo Mode: Profile updates are disabled.", "error");
      return;
    }

    try {
      setSavingProfile(true);

      const response = await fetch(`${API}/auth/profile`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify(profile),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      const updatedUser = { ...user, ...(data.user || profile) };

      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      showMessage(data.message || "Profile updated successfully");
    } catch (error) {
      showMessage(error.message || "Could not update profile", "error");
    } finally {
      setSavingProfile(false);
    }
  };

  const updatePassword = async (event) => {
    event.preventDefault();

    if (demoMode) {
      showMessage("Demo Mode: Password changes are disabled.", "error");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showMessage("New password and confirm password do not match", "error");
      return;
    }

    try {
      setChangingPassword(true);

      const response = await fetch(`${API}/auth/change-password`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password change failed");
      }

      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      showMessage(data.message || "Password changed successfully");
    } catch (error) {
      showMessage(error.message || "Could not change password", "error");
    } finally {
      setChangingPassword(false);
    }
  };

  const logout = () => {
    if (demoMode && onLogout) {
      onLogout();
      return;
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.reload();
  };

  const getInitial = (name) =>
    name ? name.charAt(0).toUpperCase() : "U";

  const navItems = [
    { id: "dashboard", icon: "▦", label: "Dashboard" },
    { id: "browse", icon: "🏪", label: "Browse Stores" },
    { id: "myRatings", icon: "★", label: "My Ratings" },
  ];

  const pageTitle = {
    dashboard: "Discover Stores",
    browse: "Browse Stores",
    myRatings: "My Ratings",
    settings: "Account Settings",
  }[activeTab];

  const renderStoreCard = (store) => {
    const myRating = Number(store.my_rating || 0);
    const overallRating = Number(store.overall_rating || 0);

    return (
      <article className="user-store-card" key={store.id || store.store_id}>
        <div className="store-card-top">
          <div className="user-store-logo">{getInitial(store.name)}</div>

          <div className="store-main-info">
            <h3>{store.name}</h3>
            <p>✉ {store.email}</p>
          </div>
        </div>

        <div className="user-store-address">
          <span>📍</span>
          <p>{store.address || "Address not available"}</p>
        </div>

        <div className="rating-overview">
          <div className="overall-rating">
            <span className="rating-label">OVERALL RATING</span>

            <div className="rating-number">
              <strong>{overallRating.toFixed(1)}</strong>
              <span>★</span>
              <small>/ 5.0</small>
            </div>
          </div>

          <div className="vertical-divider" />

          <div className="my-rating">
            <span className="rating-label">MY RATING</span>

            {myRating > 0 ? (
              <div className="my-rating-value">
                <strong>{myRating}</strong>
                <span>★</span>
              </div>
            ) : (
              <p className="not-rated">Not rated yet</p>
            )}
          </div>
        </div>

        <div className="rate-area">
          <div className="rate-heading">
            <div>
              <h4>
                {myRating > 0 ? "Update Your Rating" : "Rate This Store"}
              </h4>

              <p>
                {demoMode
                  ? "Rating submission is disabled in demo"
                  : myRating > 0
                  ? "Change your rating anytime"
                  : "How was your experience?"}
              </p>
            </div>

            <span className="rate-star">★</span>
          </div>

          <div className="rating-buttons">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                className={`rating-button ${
                  rating === myRating ? "selected" : ""
                }`}
                onClick={() => submitRating(store.id, rating)}
                disabled={demoMode || ratingLoading !== null}
                title={
                  demoMode
                    ? "Rating disabled in demo mode"
                    : `Give ${rating} star rating`
                }
              >
                {ratingLoading === `${store.id}-${rating}`
                  ? "..."
                  : `${rating} ★`}
              </button>
            ))}
          </div>

          <div className="rating-scale">
            <span>Very Poor</span>
            <span>Excellent</span>
          </div>

          {demoMode && (
            <small className="demo-rating-note">
              <span>🔒</span> Read-only demo
            </small>
          )}
        </div>
      </article>
    );
  };

  return (
    <div className="user-dashboard">
      <aside className="user-sidebar">
        <div className="user-brand">
          <div className="user-brand-icon">★</div>

          <div>
            <h2>Store Rating</h2>
            <span>Customer Panel</span>
          </div>
        </div>

        <nav className="user-nav">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`user-nav-item ${
                activeTab === item.id ? "active" : ""
              }`}
              onClick={() => {
                setActiveTab(item.id);
                setMessage("");
              }}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="user-sidebar-bottom">
          <button
            type="button"
            className={`user-nav-item ${
              activeTab === "settings" ? "active" : ""
            }`}
            onClick={() => {
              setActiveTab("settings");
              setMessage("");
            }}
          >
            <span>⚙</span>
            Settings
          </button>

          <button className="user-logout" onClick={logout}>
            <span>↪</span>
            {demoMode ? "Exit Demo" : "Logout"}
          </button>
        </div>
      </aside>

      <main className="user-main">
        <header className="user-header">
          <div>
            <p className="user-header-label">CUSTOMER DASHBOARD</p>
            <h1>{pageTitle}</h1>

            <p className="user-header-subtitle">
              {activeTab === "settings"
                ? "Manage your profile and password."
                : activeTab === "myRatings"
                ? "View and update the ratings you have submitted."
                : "Find stores and share your experience."}
            </p>
          </div>

          <div className="user-profile">
            <div className="user-avatar">{getInitial(user.name)}</div>

            <div>
              <strong>{user.name || "Customer"}</strong>
              <span>Customer</span>
            </div>
          </div>
        </header>

        {demoMode && (
          <div className="user-demo-banner">
            <div>
              <strong>👁 Demo Mode Active</strong>
              <p>
                Sample customer data is displayed. Rating and account
                modifications are disabled.
              </p>
            </div>

            <span>READ ONLY</span>
          </div>
        )}

        {message && (
          <div
            className={`user-message ${
              messageType === "error" ? "user-error" : "user-success"
            }`}
          >
            <span>{messageType === "error" ? "⚠" : "✓"}</span>
            {message}
          </div>
        )}

        {(activeTab === "dashboard" || activeTab === "browse") && (
          <>
            {activeTab === "dashboard" && (
              <section className="welcome-banner">
                <div>
                  <span className="welcome-small">WELCOME BACK 👋</span>
                  <h2>Rate. Review. Discover.</h2>
                  <p>
                    Your ratings help other customers make better choices.
                  </p>
                </div>

                <div className="welcome-star">★</div>
              </section>
            )}

            <section className="search-section">
              <div className="search-title">
                <div>
                  <p className="section-label">EXPLORE</p>
                  <h2>Find a Store</h2>
                </div>

                <span className="store-total">
                  {stores.length} {stores.length === 1 ? "Store" : "Stores"}
                </span>
              </div>

              <div className="search-box">
                <span>⌕</span>

                <input
                  type="text"
                  placeholder="Search by store name, email or address..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />

                {search && (
                  <button
                    className="clear-search"
                    onClick={() => setSearch("")}
                  >
                    ×
                  </button>
                )}
              </div>
            </section>

            {loading ? (
              <div className="user-loading">
                <div className="user-spinner" />
                <p>Finding stores...</p>
              </div>
            ) : stores.length === 0 ? (
              <div className="user-empty">
                <div className="empty-store-icon">🏪</div>
                <h3>No stores found</h3>
                <p>We couldn't find any stores matching your search.</p>

                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="clear-button"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            ) : (
              <div className="user-store-grid">
                {stores.map(renderStoreCard)}
              </div>
            )}
          </>
        )}

        {activeTab === "myRatings" && (
          <section className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <p className="section-label">YOUR ACTIVITY</p>
                <h2>Stores You Have Rated</h2>
              </div>

              <span className="store-total">
                {myRatings.length} Ratings
              </span>
            </div>

            {ratingsLoading ? (
              <div className="user-loading">
                <div className="user-spinner" />
                <p>Loading your ratings...</p>
              </div>
            ) : myRatings.length === 0 ? (
              <div className="user-empty">
                <div className="empty-store-icon">★</div>
                <h3>No ratings yet</h3>
                <p>Browse stores and submit your first rating.</p>

                <button
                  className="clear-button"
                  onClick={() => setActiveTab("browse")}
                >
                  Browse Stores
                </button>
              </div>
            ) : (
              <div className="user-store-grid">
                {myRatings.map((rating) =>
                  renderStoreCard({
                    id: rating.store_id,
                    name: rating.name,
                    email: rating.email,
                    address: rating.address,
                    overall_rating: rating.overall_rating,
                    my_rating: rating.rating,
                  })
                )}
              </div>
            )}
          </section>
        )}

        {activeTab === "settings" && (
          <div className="settings-grid">
            <section className="dashboard-panel settings-panel">
              <p className="section-label">PERSONAL INFORMATION</p>
              <h2>Update Profile</h2>

              <form onSubmit={saveProfile}>
                <label>
                  Full Name
                  <input
                    required
                    disabled={demoMode}
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                  />
                </label>

                <label>
                  Email Address
                  <input
                    required
                    type="email"
                    disabled={demoMode}
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                  />
                </label>

                <label>
                  Address
                  <textarea
                    required
                    rows="3"
                    disabled={demoMode}
                    value={profile.address}
                    onChange={(e) =>
                      setProfile({ ...profile, address: e.target.value })
                    }
                  />
                </label>

                <button
                  className="settings-submit"
                  disabled={demoMode || savingProfile}
                >
                  {demoMode
                    ? "Disabled in Demo"
                    : savingProfile
                    ? "Saving..."
                    : "Save Profile"}
                </button>
              </form>
            </section>

            <section className="dashboard-panel settings-panel">
              <p className="section-label">SECURITY</p>
              <h2>Change Password</h2>

              <form onSubmit={updatePassword}>
                <label>
                  Current Password
                  <input
                    required
                    type="password"
                    disabled={demoMode}
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        currentPassword: e.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  New Password
                  <input
                    required
                    type="password"
                    minLength="8"
                    disabled={demoMode}
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        newPassword: e.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  Confirm New Password
                  <input
                    required
                    type="password"
                    minLength="8"
                    disabled={demoMode}
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        confirmPassword: e.target.value,
                      })
                    }
                  />
                </label>

                <p className="settings-hint">
                  Password must be 8–16 characters, with at least one
                  uppercase letter and one special character.
                </p>

                <button
                  className="settings-submit"
                  disabled={demoMode || changingPassword}
                >
                  {demoMode
                    ? "Disabled in Demo"
                    : changingPassword
                    ? "Updating..."
                    : "Change Password"}
                </button>
              </form>
            </section>
          </div>
        )}

        <footer className="user-footer">
          © 2026 Store Rating Application <span>•</span> Customer Dashboard
        </footer>
      </main>
    </div>
  );
}

export default UserDashboard;
