
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";
import api from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleRegister(event) {

        event.preventDefault();

        if (
            name.trim() === "" ||
            email.trim() === "" ||
            password === "" ||
            confirmPassword === ""
        ) {
            setError("Please fill all fields");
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

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setError("");
        setLoading(true);

        try {

            const response = await api.post("/auth/register", {
                name: name.trim(),
                email: email.trim(),
                password
            });

            alert(response.data || "Registration successful!");

            navigate("/login");

        } catch (error) {

            if (error.response) {

                const message = error.response.data;

                setError(
                    typeof message === "string"
                        ? message
                        : message.message || "Registration failed"
                );

            } else {

                setError("Unable to connect to the server");

            }

        } finally {

            setLoading(false);

        }
    }

    return (

        <div className="login-container">

            <div className="login-card">

                <div className="login-header">

                    <h1>SPOT</h1>

                    <p>
                        Software Project Organization & Tracking
                    </p>

                </div>

                <h2>Create Account</h2>

                <p className="login-description">
                    Register to start managing your projects.
                </p>

                <form onSubmit={handleRegister}>

                    <div className="form-group">

                        <label>Full Name</label>

                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(event) =>
                                setName(event.target.value)
                            }
                        />

                    </div>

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
                                placeholder="Create password"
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

                    <div className="form-group">

                        <label>Confirm Password</label>

                        <div className="password-container">

                            <input
                                type={
                                    showConfirmPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(event) =>
                                    setConfirmPassword(event.target.value)
                                }
                            />

                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() =>
                                    setShowConfirmPassword(
                                        !showConfirmPassword
                                    )
                                }
                            >
                                {showConfirmPassword ? "Hide" : "Show"}
                            </button>

                        </div>

                    </div>

                    <div className="password-rules">

                        <p>Password requirements:</p>

                        <ul>
                            <li>Minimum 8 characters</li>
                            <li>At least one uppercase letter</li>
                            <li>At least one special symbol</li>
                        </ul>

                    </div>

                    {error && (

                        <p className="error-message">
                            {error}
                        </p>

                    )}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Registering..." : "Register"}
                    </button>

                </form>

                <p className="register-text">

                    Already have an account?

                    {" "}

                    <Link to="/login">
                        Login
                    </Link>

                </p>

            </div>

        </div>

    );
}

export default Register;
