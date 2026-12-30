
import { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";

import Users from "./pages/Users";
import Stores from "./pages/Stores";
import CreateUser from "./pages/CreateUser";
import CreateStore from "./pages/CreateStore";
import Ratings from "./pages/Ratings";
import Settings from "./pages/Settings";

function App() {
    const [page, setPage] = useState("login");
    const [dashboard, setDashboard] = useState(null);
    const [adminPage, setAdminPage] = useState("dashboard");
    const [isDemo, setIsDemo] = useState(false);

    // Normal login
    const handleLoginSuccess = (role) => {
        setIsDemo(false);
        setDashboard(role);

        if (role === "ADMIN") {
            setAdminPage("dashboard");
        }
    };

    // Public demo access
    const handleDemoAccess = (role) => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setIsDemo(true);
        setDashboard(role);
        setAdminPage("dashboard");
    };

    // Logout / Exit demo
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setDashboard(null);
        setIsDemo(false);
        setPage("login");
        setAdminPage("dashboard");
    };

    // ADMIN DASHBOARD
    if (dashboard === "ADMIN") {

        // Demo admin can only see the dashboard.
        if (isDemo) {
            return (
                <AdminDashboard
                    demoMode={true}
                    setAdminPage={() => {}}
                    onLogout={handleLogout}
                />
            );
        }

        return (
            <>
                {adminPage === "dashboard" && (
                    <AdminDashboard
                        demoMode={false}
                        setAdminPage={setAdminPage}
                        onLogout={handleLogout}
                    />
                )}

                {adminPage === "users" && (
                    <Users setAdminPage={setAdminPage} />
                )}

                {adminPage === "stores" && (
                    <Stores setAdminPage={setAdminPage} />
                )}

                {adminPage === "create-user" && (
                    <CreateUser setAdminPage={setAdminPage} />
                )}

                {adminPage === "create-store" && (
                    <CreateStore setAdminPage={setAdminPage} />
                )}

                {adminPage === "ratings" && (
                    <Ratings setAdminPage={setAdminPage} />
                )}

                {adminPage === "reports" && (
                    <div style={{ padding: "40px", minHeight: "100vh" }}>
                        <h1>Reports</h1>
                        <p>Reports section coming soon.</p>
                        <button onClick={() => setAdminPage("dashboard")}>
                            Back to Dashboard
                        </button>
                    </div>
                )}

                {adminPage === "settings" && (
                    <Settings setAdminPage={setAdminPage} />
                )}
            </>
        );
    }

    // USER DASHBOARD
    if (dashboard === "NORMAL_USER") {
        return (
            <UserDashboard
                demoMode={isDemo}
                onLogout={handleLogout}
            />
        );
    }

    // STORE OWNER DASHBOARD
    if (dashboard === "STORE_OWNER") {
        return (
            <OwnerDashboard
                demoMode={isDemo}
                onLogout={handleLogout}
            />
        );
    }

    // FORGOT PASSWORD
    if (page === "forgot-password") {
        return (
            <ForgotPassword
                onLogin={() => setPage("login")}
            />
        );
    }

    // REGISTER
    if (page === "register") {
        return (
            <Register
                onLogin={() => setPage("login")}
            />
        );
    }

    // LOGIN
    return (
        <Login
            onRegister={() => setPage("register")}
            onForgotPassword={() => setPage("forgot-password")}
            onLoginSuccess={handleLoginSuccess}
            onDemoAccess={handleDemoAccess}
        />
    );
}

export default App;
