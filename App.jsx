import React, { useState, useEffect } from "react";
import "./App.css"; // We'll keep the same CSS separately

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isFormValid, setIsFormValid] = useState(false);

  // Validate email
  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  // Validate password (min 6 chars)
  const validatePassword = (value) => value.length >= 6;

  // Update form validity dynamically
  useEffect(() => {
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);

    if (email && !isEmailValid) {
      setEmailError("Please enter a valid email address");
    } else {
      setEmailError("");
    }

    if (password && !isPasswordValid) {
      setPasswordError("Password must be at least 6 characters");
    } else {
      setPasswordError("");
    }

    setIsFormValid(isEmailValid && isPasswordValid);
  }, [email, password]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      alert("✅ Form submitted successfully!");
    }
  };

  return (
    <div className="form-container">
      <h2>Form Validation Example</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          <div className="error">{emailError}</div>
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          <div className="error">{passwordError}</div>
        </div>

        <button type="submit" className="submit-btn" disabled={!isFormValid}>
          Submit
        </button>
      </form>
    </div>
  );
}
