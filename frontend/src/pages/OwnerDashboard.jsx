
import { useEffect, useState } from "react";
import "./OwnerDashboard.css";

const DEMO_STORES = [
    {
        id: 101,
        name: "TechZone Electronics",
        email: "techzone@example.com",
        address: "FC Road, Pune, Maharashtra",
        average_rating: 4.8,
        total_ratings: 125,
    },
    {
        id: 102,
        name: "FreshMart Supermarket",
        email: "freshmart@example.com",
        address: "Baner, Pune, Maharashtra",
        average_rating: 4.5,
        total_ratings: 98,
    },
    {
        id: 103,
        name: "StyleHub Fashion",
        email: "stylehub@example.com",
        address: "Hinjewadi, Pune, Maharashtra",
        average_rating: 4.2,
        total_ratings: 76,
    },
];

const DEMO_RATINGS = [
    {
        id: 1,
        user_name: "Rahul Sharma",
        user_email: "rahul@example.com",
        store_id: 101,
        rating: 5,
        created_at: "2026-12-28",
    },
    {
        id: 2,
        user_name: "Priya Patil",
        user_email: "priya@example.com",
        store_id: 102,
        rating: 4,
        created_at: "2026-12-27",
    },
    {
        id: 3,
        user_name: "Amit Deshmukh",
        user_email: "amit@example.com",
        store_id: 103,
        rating: 4,
        created_at: "2026-12-26",
    },
    {
        id: 4,
        user_name: "Sneha Joshi",
        user_email: "sneha@example.com",
        store_id: 101,
        rating: 5,
        created_at: "2026-12-25",
    },
    {
        id: 5,
        user_name: "Karan Shah",
        user_email: "karan@example.com",
        store_id: 102,
        rating: 5,
        created_at: "2026-12-24",
    },
];

function OwnerDashboard({
    onLogout,
    demoMode = false,
}) {
    const [stores, setStores] = useState([]);
    const [ratings, setRatings] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("Dashboard");

    const [owner, setOwner] = useState(() => {
        if (demoMode) {
            return {
                name: "Demo Store Owner",
                email: "demo.owner@example.com",
                address: "Pune, Maharashtra",
            };
        }

        try {
            return JSON.parse(localStorage.getItem("user") || "{}");
        } catch {
            return {};
        }
    });

    const [profileForm, setProfileForm] = useState({
        name: owner.name || "",
        email: owner.email || "",
        address: owner.address || "",
    });

    const [passwordForm, setPasswordForm] = useState({
        currentPassword: "",
        newPassword: "",
    });

    const [settingsMessage, setSettingsMessage] = useState("");
    const [settingsLoading, setSettingsLoading] = useState(false);

    const token = localStorage.getItem("token");

    const fetchOwnerDashboard = async () => {
        if (demoMode) {
            setStores(DEMO_STORES);
            setRatings(DEMO_RATINGS);
            setLoading(false);
            setMessage("");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            const response = await fetch(
                "https://store-rating-backend-3bka.onrender.com/api/owner/dashboard",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setStores([]);
                setRatings([]);
                setMessage(
                    data.message || "Failed to load owner dashboard"
                );
                return;
            }

            setStores(data.stores || []);
            setRatings(data.ratings || []);

        } catch (error) {
            console.error("Owner dashboard error:", error);
            setMessage("Server connection failed");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOwnerDashboard();
    }, [demoMode]);

    const totalRatings = stores.reduce(
        (total, store) =>
            total + Number(store.total_ratings || 0),
        0
    );

    const averageRating =
        totalRatings > 0
            ? (
                stores.reduce(
                    (total, store) =>
                        total +
                        Number(store.average_rating || 0) *
                        Number(store.total_ratings || 0),
                    0
                ) / totalRatings
            ).toFixed(1)
            : "0.0";

    const getStoreName = (storeId) => {
        const store = stores.find(
            (item) => Number(item.id) === Number(storeId)
        );

        return store?.name || "Unknown Store";
    };

    const handleProfileChange = (e) => {
        const { name, value } = e.target;

        setProfileForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPasswordForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const updateProfile = async (e) => {
        e.preventDefault();

        if (demoMode) {
            setSettingsMessage(
                "Profile editing is unavailable in demo mode."
            );
            return;
        }

        try {
            setSettingsLoading(true);
            setSettingsMessage("");

            const response = await fetch(
                "https://store-rating-backend-3bka.onrender.com/api/auth/profile",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(profileForm),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setSettingsMessage(
                    data.message || "Profile update failed"
                );
                return;
            }

            const updatedUser = data.user;

            localStorage.setItem("user", JSON.stringify(updatedUser));
            setOwner(updatedUser);

            setProfileForm({
                name: updatedUser.name || "",
                email: updatedUser.email || "",
                address: updatedUser.address || "",
            });

            setSettingsMessage("Profile updated successfully!");

        } catch (error) {
            console.error("Profile update error:", error);
            setSettingsMessage("Server connection failed");
        } finally {
            setSettingsLoading(false);
        }
    };

    const updatePassword = async (e) => {
        e.preventDefault();

        if (demoMode) {
            setSettingsMessage(
                "Password changes are unavailable in demo mode."
            );
            return;
        }

        try {
            setSettingsLoading(true);
            setSettingsMessage("");

            const response = await fetch(
                "https://store-rating-backend-3bka.onrender.com/api/auth/change-password",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(passwordForm),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setSettingsMessage(
                    data.message || "Password change failed"
                );
                return;
            }

            setPasswordForm({
                currentPassword: "",
                newPassword: "",
            });

            setSettingsMessage(
                data.message || "Password changed successfully!"
            );

        } catch (error) {
            console.error("Password change error:", error);
            setSettingsMessage("Server connection failed");
        } finally {
            setSettingsLoading(false);
        }
    };

    const renderStoreCard = (store) => (
        <article className="owner-store-card" key={store.id}>
            <div className="store-header">
                <div className="store-icon">🏪</div>

                <div className="store-title">
                    <h2>{store.name}</h2>
                    <span>Store ID: #{store.id}</span>
                </div>

                <div className="rating-badge">
                    ⭐ {Number(store.average_rating || 0).toFixed(1)}
                </div>
            </div>

            <div className="store-info">
                <div className="info-item">
                    <span>✉</span>
                    <div>
                        <small>Email</small>
                        <p>{store.email || "Not available"}</p>
                    </div>
                </div>

                <div className="info-item">
                    <span>⌖</span>
                    <div>
                        <small>Address</small>
                        <p>{store.address || "Not available"}</p>
                    </div>
                </div>
            </div>

            <div className="rating-summary">
                <div>
                    <span>Average Rating</span>
                    <strong>
                        {Number(store.average_rating || 0).toFixed(1)}
                        <small>/ 5</small>
                    </strong>
                </div>

                <div>
                    <span>Total Reviews</span>
                    <strong>{store.total_ratings || 0}</strong>
                </div>
            </div>
        </article>
    );

    const renderDashboard = () => (
        <>
            <section className="owner-welcome">
                <div>
                    <span>WELCOME BACK 👋</span>
                    <h2>Hello, {owner.name || "Store Owner"}!</h2>
                    <p>
                        Here's an overview of your stores and customer feedback.
                    </p>
                </div>

                <div className="welcome-icon">🏪</div>
            </section>

            <section className="owner-stats">
                <div className="owner-stat-card">
                    <div className="stat-icon purple">🏪</div>
                    <div>
                        <span>My Stores</span>
                        <strong>{stores.length}</strong>
                    </div>
                </div>

                <div className="owner-stat-card">
                    <div className="stat-icon yellow">⭐</div>
                    <div>
                        <span>Average Rating</span>
                        <strong>{averageRating}</strong>
                    </div>
                </div>

                <div className="owner-stat-card">
                    <div className="stat-icon blue">👥</div>
                    <div>
                        <span>Total Ratings</span>
                        <strong>{totalRatings}</strong>
                    </div>
                </div>

                <div className="owner-stat-card">
                    <div className="stat-icon green">✓</div>
                    <div>
                        <span>Account Status</span>
                        <strong>Active</strong>
                    </div>
                </div>
            </section>

            <section className="owner-content">
                <div className="section-heading">
                    <div>
                        <span>YOUR BUSINESS</span>
                        <h2>Recent Stores</h2>
                    </div>

                    <button
                        className="refresh-button"
                        onClick={fetchOwnerDashboard}
                    >
                        ↻ Refresh
                    </button>
                </div>

                {stores.length === 0 ? (
                    <div className="owner-empty">
                        <div className="empty-icon">🏪</div>
                        <h3>No Stores Found</h3>
                        <p>No stores are currently assigned to your account.</p>
                    </div>
                ) : (
                    <div className="owner-stores">
                        {stores.slice(0, 3).map(renderStoreCard)}
                    </div>
                )}

                <button
                    className="refresh-button"
                    onClick={() => setActiveTab("My Stores")}
                >
                    View All Stores →
                </button>
            </section>
        </>
    );

    const renderStores = () => (
        <section className="owner-content">
            <div className="section-heading">
                <div>
                    <span>YOUR BUSINESS</span>
                    <h2>My Stores</h2>
                </div>

                <button
                    className="refresh-button"
                    onClick={fetchOwnerDashboard}
                >
                    ↻ Refresh
                </button>
            </div>

            {stores.length === 0 ? (
                <div className="owner-empty">
                    <div className="empty-icon">🏪</div>
                    <h3>No Stores Found</h3>
                    <p>You don't have any stores assigned to your account.</p>
                </div>
            ) : (
                <div className="owner-stores">
                    {stores.map(renderStoreCard)}
                </div>
            )}
        </section>
    );

    const renderRatings = () => (
        <section className="owner-content">
            <div className="section-heading">
                <div>
                    <span>CUSTOMER FEEDBACK</span>
                    <h2>Customer Ratings</h2>
                </div>

                <button
                    className="refresh-button"
                    onClick={fetchOwnerDashboard}
                >
                    ↻ Refresh
                </button>
            </div>

            <div className="ratings-section">
                <div className="ratings-heading">
                    <div>
                        <h3>All Customer Reviews</h3>
                        <p>Ratings received across all your stores.</p>
                    </div>

                    <span className="review-count">
                        {ratings.length} Reviews
                    </span>
                </div>

                {ratings.length === 0 ? (
                    <div className="no-ratings">
                        <span>⭐</span>
                        <p>No customer ratings received yet.</p>
                    </div>
                ) : (
                    <div className="ratings-table-wrapper">
                        <table className="ratings-table">
                            <thead>
                                <tr>
                                    <th>Customer</th>
                                    <th>Email</th>
                                    <th>Store</th>
                                    <th>Rating</th>
                                    <th>Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {ratings.map((rating) => (
                                    <tr key={rating.id}>
                                        <td>
                                            <div className="customer-cell">
                                                <div className="customer-avatar">
                                                    {(rating.user_name || "U")
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <strong>
                                                    {rating.user_name || "Customer"}
                                                </strong>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="customer-email">
                                                {rating.user_email || "Not available"}
                                            </span>
                                        </td>

                                        <td>
                                            {getStoreName(rating.store_id)}
                                        </td>

                                        <td>
                                            <span className="rating-value">
                                                ⭐ {rating.rating}
                                            </span>
                                        </td>

                                        <td>
                                            <span className="rating-date">
                                                {rating.created_at
                                                    ? new Date(
                                                        rating.created_at
                                                    ).toLocaleDateString()
                                                    : "Not available"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </section>
    );

    const renderSettings = () => (
        <section className="owner-content">
            <div className="section-heading">
                <div>
                    <span>ACCOUNT MANAGEMENT</span>
                    <h2>Settings</h2>
                </div>
            </div>

            {demoMode && (
                <div className="owner-message">
                    🔒 Settings are available only for registered store owners.
                </div>
            )}

            <div className="owner-store-card">
                <div className="ratings-heading">
                    <div>
                        <h3>Profile Information</h3>
                        <p>Update your account details.</p>
                    </div>
                </div>

                <form
                    onSubmit={updateProfile}
                    className="owner-settings-form"
                >
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        value={profileForm.name}
                        onChange={handleProfileChange}
                        disabled={demoMode}
                        required
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={profileForm.email}
                        onChange={handleProfileChange}
                        disabled={demoMode}
                        required
                    />

                    <label>Address</label>
                    <textarea
                        name="address"
                        value={profileForm.address}
                        onChange={handleProfileChange}
                        rows="3"
                        disabled={demoMode}
                    />

                    <button
                        type="submit"
                        disabled={settingsLoading || demoMode}
                    >
                        Update Profile
                    </button>
                </form>
            </div>

            <div className="owner-store-card">
                <div className="ratings-heading">
                    <div>
                        <h3>Change Password</h3>
                        <p>Update your account password securely.</p>
                    </div>
                </div>

                <form
                    onSubmit={updatePassword}
                    className="owner-settings-form"
                >
                    <label>Current Password</label>
                    <input
                        type="password"
                        name="currentPassword"
                        value={passwordForm.currentPassword}
                        onChange={handlePasswordChange}
                        disabled={demoMode}
                        required
                    />

                    <label>New Password</label>
                    <input
                        type="password"
                        name="newPassword"
                        value={passwordForm.newPassword}
                        onChange={handlePasswordChange}
                        minLength="8"
                        disabled={demoMode}
                        required
                    />

                    <button
                        type="submit"
                        disabled={settingsLoading || demoMode}
                    >
                        Change Password
                    </button>
                </form>
            </div>

            {settingsMessage && (
                <div className="owner-message">
                    {settingsMessage}
                </div>
            )}
        </section>
    );

    const tabs = [
        { name: "Dashboard", icon: "▣" },
        { name: "My Stores", icon: "🏪" },
        { name: "Customer Ratings", icon: "⭐" },
        { name: "Settings", icon: "⚙" },
    ];

    return (
        <div className="owner-page">

            <aside className="owner-sidebar">
                <div className="owner-logo">
                    <div className="owner-logo-icon">★</div>

                    <div>
                        <h2>Store Rating</h2>
                        <span>Owner Panel</span>
                    </div>
                </div>

                <nav className="owner-nav">
                    {tabs.map((tab) => (
                        <div
                            key={tab.name}
                            className={`owner-nav-item ${
                                activeTab === tab.name ? "active" : ""
                            }`}
                            onClick={() => {
                                setActiveTab(tab.name);
                                setSettingsMessage("");
                                setMessage("");
                            }}
                        >
                            <span>{tab.icon}</span>
                            {tab.name}
                        </div>
                    ))}
                </nav>

                <button className="owner-logout" onClick={onLogout}>
                    <span>↪</span>
                    {demoMode ? "Exit Demo" : "Logout"}
                </button>
            </aside>

            <main className="owner-main">
                <header className="owner-header">
                    <div>
                        <span className="owner-label">STORE OWNER</span>
                        <h1>{activeTab}</h1>
                        <p>
                            Manage your stores and monitor customer ratings.
                        </p>
                    </div>

                    <div className="owner-profile">
                        <div className="owner-avatar">
                            {(owner.name || "O").charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <strong>{owner.name || "Store Owner"}</strong>
                            <span>{owner.email || "Owner Account"}</span>
                        </div>
                    </div>
                </header>

                {demoMode && (
                    <div className="owner-message owner-demo-banner">
                        <div>
                            <strong>👁 Demo Mode Active</strong>
                            <p>
                                Sample business data is displayed.
                                Changes to account settings are disabled.
                            </p>
                        </div>
                        <span>READ ONLY</span>
                    </div>
                )}

                {message && (
                    <div className="owner-message error">
                        ⚠ {message}
                    </div>
                )}

                {loading ? (
                    <div className="owner-loading">
                        <div className="owner-spinner"></div>
                        <p>Loading owner dashboard...</p>
                    </div>
                ) : (
                    <>
                        {activeTab === "Dashboard" && renderDashboard()}
                        {activeTab === "My Stores" && renderStores()}
                        {activeTab === "Customer Ratings" && renderRatings()}
                        {activeTab === "Settings" && renderSettings()}
                    </>
                )}

                <footer className="owner-footer">
                    © 2026 Store Rating System
                    {demoMode && " • Demo Preview"}
                </footer>
            </main>
        </div>
    );
}

export default OwnerDashboard;
