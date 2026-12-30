
import { useState } from "react";
import "./Login.css";

function Login({
    onRegister,
    onLoginSuccess,
    onForgotPassword,
    onDemoAccess,
}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(
                "https://store-rating-backend-3bka.onrender.com/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                        password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Login failed");
                return;
            }

            if (!data.token || !data.user) {
                setMessage("Invalid server response");
                return;
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            onLoginSuccess(data.user.role);

        } catch (error) {
            console.error("Login error:", error);
            setMessage("Unable to connect to the server. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">

                <div className="login-left">
                    <div className="brand-icon">★</div>

                    <h1>Store Rating</h1>

                    <p>
                        Discover stores, share your experience,
                        and help others make better choices.
                    </p>

                    <div className="features">
                        <div className="feature">
                            <span>1</span>
                            <div>
                                <strong>Rate Stores</strong>
                                <small>Share your experience</small>
                            </div>
                        </div>

                        <div className="feature">
                            <span>2</span>
                            <div>
                                <strong>Trusted Reviews</strong>
                                <small>Find customer feedback</small>
                            </div>
                        </div>

                        <div className="feature">
                            <span>3</span>
                            <div>
                                <strong>Find Better Stores</strong>
                                <small>Discover highly rated stores</small>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="login-right">
                    <div className="login-header">
                        <h2>Welcome Back</h2>
                        <p>Login to continue to your account</p>
                    </div>

                    <form onSubmit={handleLogin}>
                        <div className="input-group">
                            <label htmlFor="email">Email Address</label>

                            <div className="input-wrapper">
                                <span>Email</span>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Password</label>

                            <div className="input-wrapper">
                                <span>Password</span>
                                <input
                                    id="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="login-options">
                            <label className="remember">
                                <input type="checkbox" />
                                Remember me
                            </label>

                            <button
                                type="button"
                                className="forgot-btn"
                                onClick={onForgotPassword}
                            >
                                Forgot Password?
                            </button>
                        </div>

                        <button
                            className="login-button"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    {message && (
                        <div className="message error">{message}</div>
                    )}

                    <div className="divider">
                        <span>Secure Login</span>
                    </div>

                    <p className="signup-text">
                        Don't have an account?{" "}
                        <span onClick={onRegister}>Create Account</span>
                    </p>

                    {/* Recruiter Demo Section */}
                    <div className="demo-section">
                        <div className="demo-heading">
                            <span className="demo-icon">✦</span>
                            <h3>Explore Demo Dashboards</h3>
                        </div>

                        <p>
                            Recruiter? Explore the application without
                            creating an account.
                        </p>

                        <div className="demo-buttons">
                            <button
                                type="button"
                                onClick={() => onDemoAccess("NORMAL_USER")}
                            >
                                <span>👤</span>
                                User Dashboard
                            </button>

                            <button
                                type="button"
                                onClick={() => onDemoAccess("STORE_OWNER")}
                            >
                                <span>🏪</span>
                                Store Owner Dashboard
                            </button>

                            <button
                                type="button"
                                onClick={() => onDemoAccess("ADMIN")}
                            >
                                <span>⚙️</span>
                                Admin Dashboard
                            </button>
                        </div>

                        <small className="demo-note">
                            Demo access · No login required
                        </small>
                    </div>
                </div>
            </div>

            <div className="copyright">
                © 2026 Store Rating Application. All rights reserved.
            </div>
        </div>
    );
}

export default Login;
