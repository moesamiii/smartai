import { useState } from "react";
import { useClinicAuth } from "../context/ClinicAuthContext";

export default function Login() {
  const { login } = useClinicAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setErrorMsg("");
    setLoading(true);

    try {
      await login(email, password);
      window.location.reload();
    } catch (error) {
      setErrorMsg(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Clinic CRM Login</h1>
        <p>Login to manage patients, bookings, and WhatsApp messages.</p>

        {errorMsg && <div className="error-box">{errorMsg}</div>}

        <label>Email</label>
        <input
          type="email"
          placeholder="clinic@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Clinic password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </main>
  );
}
