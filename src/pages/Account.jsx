import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Account.css";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function Account() {
  const [mode, setMode] = useState("register");
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setMessage("");
  };

  const switchMode = () => {
    setMode((current) => (current === "register" ? "login" : "register"));
    setErrors({});
    setMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    if (mode === "register" && form.name.trim().length < 2) {
      nextErrors.name = "Enter your full name";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address";
    }
    if (form.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters";
    }
    if (mode === "register" && form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setMessage("");
      return;
    }

    const accounts = JSON.parse(localStorage.getItem("freshcartAccounts") || "[]");
    if (mode === "register") {
      if (accounts.some((account) => account.email.toLowerCase() === form.email.toLowerCase())) {
        setErrors({ email: "An account with this email already exists" });
        return;
      }

      accounts.push({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      localStorage.setItem("freshcartAccounts", JSON.stringify(accounts));
      setMessage("Account created successfully.");
      setForm(emptyForm);
      return;
    }

    const account = accounts.find(
      (item) =>
        item.email.toLowerCase() === form.email.toLowerCase() &&
        item.password === form.password,
    );
    if (!account) {
      setErrors({ password: "Email or password is incorrect" });
      return;
    }

    localStorage.setItem("freshcartCurrentUser", JSON.stringify(account));
    setMessage(`Welcome back, ${account.name}.`);
  };

  return (
    <div className="account-page">
      <Navbar />
      <main className="account-shell">
        <section className="account-card" aria-labelledby="account-title">
          <div className="account-image" role="img" aria-label="Fresh vegetables in a basket" />
          <div className="account-form-wrap">
            <h1 id="account-title">
              {mode === "register" ? "Create an Account" : "Welcome Back"}
            </h1>
            <p className="account-subtitle">
              {mode === "register"
                ? "Join FreshCart and shop fresh, healthy groceries."
                : "Sign in to continue shopping with FreshCart."}
            </p>

            <form className="account-form" onSubmit={handleSubmit} noValidate>
              {mode === "register" && (
                <label>
                  <span>Full Name</span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Enter your name"
                    autoComplete="name"
                  />
                  {errors.name && <small>{errors.name}</small>}
                </label>
              )}

              <label>
                <span>Email Address</span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="Enter your email"
                  autoComplete="email"
                />
                {errors.email && <small>{errors.email}</small>}
              </label>

              <label>
                <span>Password</span>
                <input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={updateField}
                  placeholder="Enter your password"
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                />
                {errors.password && <small>{errors.password}</small>}
              </label>

              {mode === "register" && (
                <label>
                  <span>Confirm Password</span>
                  <input
                    name="confirmPassword"
                    type="password"
                    value={form.confirmPassword}
                    onChange={updateField}
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                  />
                  {errors.confirmPassword && <small>{errors.confirmPassword}</small>}
                </label>
              )}

              {message && <p className="account-message" role="status">{message}</p>}

              <button type="submit" className="account-submit">
                {mode === "register" ? "Create Account" : "Sign In"}
              </button>
            </form>

            <button type="button" className="account-switch" onClick={switchMode}>
              {mode === "register"
                ? "Already have an account? Sign in"
                : "New to FreshCart? Create an account"}
            </button>

            <Link className="account-home" to="/">Back to home</Link>
          </div>
        </section>
      </main>
    </div>
  );
}
