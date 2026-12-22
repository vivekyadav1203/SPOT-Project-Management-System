
import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    function handleLogin(event) {

        event.preventDefault();

        if (email === "" || password === "") {
            setError("Please enter email and password");
            return;
        }

        if (!email.includes("@")) {
            setError("Please enter a valid email address");
            return;
        }

        if (password.length < 8) {
            setError("Password must contain at least 8 characters");
            return;
        }

        if (!/[A-Z]/.test(password)) {
            setError("Password must contain at least one uppercase letter");
            return;
        }

        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            setError("Password must contain at least one special symbol");
            return;
        }

        setError("");

        alert("Login form submitted successfully!");
    }


    return (
        <div className="login-container">

            <div className="login-card">

                <div className="login-header">

                    <h1>SPOT</h1>

                    <p>Software Project Organization & Tracking</p>

                </div>

                <h2>Welcome Back!</h2>

                <p className="login-description">
                    Login to manage your projects and tasks.
                </p>

                <form onSubmit={handleLogin}>

                    <div className="form-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(event) =>
                                setEmail(event.target.value)
                            }
                        />

                    </div>

                    <div className="form-group">

                        <label>Password</label>

                        <div className="password-container">

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) =>
                                    setPassword(event.target.value)
                                }
                            />

                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>

                    </div>

                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                    <button type="submit" className="login-button">
                        Login
                    </button>

                </form>

                <p className="register-text">
                    Don't have an account?
                    {" "}
                    <Link to="/register">Register</Link>
                </p>

            </div>

        </div>
    );
}

export default Login;
