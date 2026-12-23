
import { useState } from "react";
import { useNavigate } from "react-router";
import { signUp } from "../../services/authService";

function Signup() {
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    passwordConf: "",
  });

  const { username, password, passwordConf } = formData;

  function handleChange(event) {
    setError("");
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (password !== passwordConf) {
      setError("Passwords do not match");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await signUp(formData);
      navigate("/sign-in");
    } catch (err) {
      setError(
        err?.response?.data?.message || "Unable to create account"
      );
      setSubmitting(false);
    }
  }

  function isFormInvalid() {
    return !(username && password && passwordConf);
  }

  return (
    <main className="auth-page">
      <div className="auth-card">

        <div className="auth-header">
          <div className="auth-icon">⛽</div>
          <h1>Create Account</h1>
          <p>Join us and start exploring petrol stations</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">

          <div className="auth-field">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Choose a username"
              value={username}
              onChange={handleChange}
              autoComplete="username"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              value={password}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="confirm">Confirm Password</label>
            <input
              type="password"
              id="confirm"
              name="passwordConf"
              placeholder="Confirm your password"
              value={passwordConf}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="auth-submit"
            disabled={isFormInvalid() || submitting}
          >
            {submitting ? "Creating Account..." : "Sign Up"}
          </button>

          <button
            type="button"
            className="auth-cancel"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>

        </form>

        <div className="auth-footer">
          <span>Petrol Stations</span>
          <p>Find your station. Enjoy the journey.</p>
        </div>

      </div>
    </main>
  );
}

export default Signup;
