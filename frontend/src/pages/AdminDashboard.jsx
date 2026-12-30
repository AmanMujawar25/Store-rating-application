
import { useEffect, useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard({
    setAdminPage,
    onLogout,
    demoMode = false,
}) {
    const demoStats = {
        totalUsers: 1250,
        totalStores: 86,
        totalRatings: 3420,
        totalOwners: 64,
    };

    const [stats, setStats] = useState({
        totalUsers: 0,
        totalStores: 0,
        totalRatings: 0,
        totalOwners: 0,
    });

    const [message, setMessage] = useState("");

    useEffect(() => {
        // Demo mode uses static sample data.
        // No backend API request is made.
        if (demoMode) {
            setStats(demoStats);
            return;
        }

        const fetchStats = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    "https://store-rating-backend-3bka.onrender.com/api/admin/stats",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    setMessage(
                        data.message || "Failed to load dashboard"
                    );
                    return;
                }

                setStats({
                    totalUsers: data.totalUsers || 0,
                    totalStores: data.totalStores || 0,
                    totalRatings: data.totalRatings || 0,
                    totalOwners: data.totalOwners || 0,
                });
            } catch (error) {
                console.error("Dashboard error:", error);
                setMessage("Server connection failed");
            }
        };

        fetchStats();
    }, [demoMode]);

    const navigate = (page) => {
        if (!demoMode) {
            setAdminPage(page);
        }
    };

    const statCards = [
        {
            title: "USERS",
            value: stats.totalUsers,
            description: "Total registered users",
            footer: "Active platform users",
            icon: "👥",
            className: "users-card",
        },
        {
            title: "STORES",
            value: stats.totalStores,
            description: "Total registered stores",
            footer: "Stores on platform",
            icon: "🏪",
            className: "stores-card",
        },
        {
            title: "RATINGS",
            value: stats.totalRatings,
            description: "Total customer ratings",
            footer: "Reviews submitted",
            icon: "★",
            className: "ratings-card",
        },
        {
            title: "OWNERS",
            value: stats.totalOwners,
            description: "Registered store owners",
            footer: "Store managers",
            icon: "👔",
            className: "owners-card",
        },
    ];

    const overviewItems = [
        {
            title: "Registered Users",
            subtitle: "Users using the platform",
            value: stats.totalUsers,
            icon: "👥",
        },
        {
            title: "Available Stores",
            subtitle: "Stores registered in system",
            value: stats.totalStores,
            icon: "🏪",
        },
        {
            title: "Customer Ratings",
            subtitle: "Total ratings submitted",
            value: stats.totalRatings,
            icon: "★",
        },
        {
            title: "Store Owners",
            subtitle: "Registered store owners",
            value: stats.totalOwners,
            icon: "👔",
        },
    ];

    const quickActions = [
        {
            title: "Add New User",
            subtitle: "Create a new platform user",
            icon: "➕",
            page: "create-user",
        },
        {
            title: "Manage Users",
            subtitle: "View and manage registered users",
            icon: "👥",
            page: "users",
        },
        {
            title: "Add New Store",
            subtitle: "Register a new store",
            icon: "🏪",
            page: "create-store",
        },
        {
            title: "Manage Stores",
            subtitle: "View registered stores",
            icon: "🏪",
            page: "stores",
        },
        {
            title: "View Ratings",
            subtitle: "Monitor customer reviews",
            icon: "★",
            page: "ratings",
        },
        {
            title: "Generate Reports",
            subtitle: "View platform reports",
            icon: "📊",
            page: "reports",
        },
    ];

    return (
        <div className="admin-dashboard">

            {/* Sidebar */}
            <aside className="admin-sidebar">

                <div className="admin-logo">
                    <div className="admin-logo-icon">★</div>

                    <div>
                        <h2>Store Rating</h2>
                        <span>Admin Panel</span>
                    </div>
                </div>

                <nav className="admin-nav">

                    <a
                        className="nav-item active"
                        onClick={() => navigate("dashboard")}
                    >
                        <span>▦</span>
                        Dashboard
                    </a>

                    <a
                        className={`nav-item ${demoMode ? "demo-disabled" : ""}`}
                        onClick={() => navigate("users")}
                    >
                        <span>👥</span>
                        Users
                        {demoMode && <small>🔒</small>}
                    </a>

                    <a
                        className={`nav-item ${demoMode ? "demo-disabled" : ""}`}
                        onClick={() => navigate("stores")}
                    >
                        <span>🏪</span>
                        Stores
                        {demoMode && <small>🔒</small>}
                    </a>

                    <a
                        className={`nav-item ${demoMode ? "demo-disabled" : ""}`}
                        onClick={() => navigate("ratings")}
                    >
                        <span>★</span>
                        Ratings
                        {demoMode && <small>🔒</small>}
                    </a>

                    <a
                        className={`nav-item ${demoMode ? "demo-disabled" : ""}`}
                        onClick={() => navigate("reports")}
                    >
                        <span>📊</span>
                        Reports
                        {demoMode && <small>🔒</small>}
                    </a>

                    <a
                        className={`nav-item ${demoMode ? "demo-disabled" : ""}`}
                        onClick={() => navigate("create-user")}
                    >
                        <span>➕</span>
                        Add User
                        {demoMode && <small>🔒</small>}
                    </a>

                    <a
                        className={`nav-item ${demoMode ? "demo-disabled" : ""}`}
                        onClick={() => navigate("create-store")}
                    >
                        <span>➕</span>
                        Add Store
                        {demoMode && <small>🔒</small>}
                    </a>

                </nav>

                <div className="sidebar-bottom">

                    <a
                        className={`nav-item ${demoMode ? "demo-disabled" : ""}`}
                        onClick={() => navigate("settings")}
                    >
                        <span>⚙</span>
                        Settings
                        {demoMode && <small>🔒</small>}
                    </a>

                    <button
                        className="logout-btn"
                        onClick={onLogout}
                    >
                        <span>↪</span>
                        {demoMode ? "Exit Demo" : "Logout"}
                    </button>

                </div>

            </aside>

            {/* Main Content */}
            <main className="admin-main">

                {/* Header */}
                <header className="admin-header">

                    <div>
                        <p className="header-small">
                            ADMINISTRATION
                        </p>

                        <h1>Dashboard</h1>

                        <p className="header-subtitle">
                            Welcome back! Here's what's happening with your platform.
                        </p>
                    </div>

                    <div className="admin-profile">

                        <div className="notification">
                            🔔
                        </div>

                        <div className="profile-avatar">
                            A
                        </div>

                        <div className="profile-info">
                            <strong>
                                {demoMode ? "Demo Administrator" : "Administrator"}
                            </strong>

                            <span>Super Admin</span>
                        </div>

                    </div>

                </header>

                {/* Demo Banner */}
                {demoMode && (
                    <div className="admin-demo-banner">
                        <div>
                            <strong>👁 Demo Mode Active</strong>
                            <p>
                                You are viewing sample dashboard data.
                                Management actions are disabled.
                            </p>
                        </div>

                        <span>READ ONLY</span>
                    </div>
                )}

                {/* Error Message */}
                {message && (
                    <div className="dashboard-message">
                        ⚠ {message}
                    </div>
                )}

                {/* Statistics */}
                <section className="stats-grid">

                    {statCards.map((card) => (
                        <div
                            className={`stat-card ${card.className}`}
                            key={card.title}
                        >
                            <div className="stat-top">
                                <div className="stat-icon">
                                    {card.icon}
                                </div>

                                <span className="stat-label">
                                    {card.title}
                                </span>
                            </div>

                            <h2>{card.value.toLocaleString("en-IN")}</h2>

                            <p>{card.description}</p>

                            <div className="stat-footer">
                                <span>●</span>
                                {card.footer}
                            </div>
                        </div>
                    ))}

                </section>

                {/* Bottom Section */}
                <section className="dashboard-grid">

                    {/* Platform Overview */}
                    <div className="dashboard-panel">

                        <div className="panel-header">
                            <div>
                                <h3>Platform Overview</h3>
                                <p>Current system statistics</p>
                            </div>

                            <button
                                className="view-btn"
                                disabled={demoMode}
                                onClick={() => navigate("reports")}
                            >
                                View Details →
                            </button>
                        </div>

                        <div className="overview-list">

                            {overviewItems.map((item) => (
                                <div
                                    className="overview-item"
                                    key={item.title}
                                >
                                    <div className="overview-icon">
                                        {item.icon}
                                    </div>

                                    <div>
                                        <strong>{item.title}</strong>
                                        <span>{item.subtitle}</span>
                                    </div>

                                    <b>
                                        {item.value.toLocaleString("en-IN")}
                                    </b>
                                </div>
                            ))}

                        </div>

                    </div>

                    {/* Quick Actions */}
                    <div className="dashboard-panel quick-panel">

                        <div className="panel-header">
                            <div>
                                <h3>Quick Actions</h3>
                                <p>
                                    {demoMode
                                        ? "Available in administrator login"
                                        : "Manage your platform"}
                                </p>
                            </div>
                        </div>

                        {quickActions.map((action) => (
                            <button
                                className="quick-action"
                                key={action.title}
                                disabled={demoMode}
                                onClick={() => navigate(action.page)}
                                title={
                                    demoMode
                                        ? "Unavailable in demo mode"
                                        : action.title
                                }
                            >
                                <span>{action.icon}</span>

                                <div>
                                    <strong>{action.title}</strong>
                                    <small>{action.subtitle}</small>
                                </div>

                                <b>{demoMode ? "🔒" : "→"}</b>
                            </button>
                        ))}

                    </div>

                </section>

                {/* Footer */}
                <footer className="admin-footer">
                    © 2026 Store Rating Application
                    <span>•</span>
                    Admin Dashboard
                    {demoMode && <span>• Demo Preview</span>}
                </footer>

            </main>

        </div>
    );
}

export default AdminDashboard;
