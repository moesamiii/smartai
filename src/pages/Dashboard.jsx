import { useClinicAuth } from "../context/ClinicAuthContext";

export default function Dashboard() {
  const { clinic, logout } = useClinicAuth();

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>{clinic?.clinic_name || "Clinic Dashboard"}</h1>
          <p>Multi-Clinic WhatsApp CRM</p>
        </div>

        <button onClick={logout}>Logout</button>
      </header>

      <section className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Patients</h2>
          <p>Manage clinic patients.</p>
        </div>

        <div className="dashboard-card">
          <h2>Bookings</h2>
          <p>Manage appointments and follow-ups.</p>
        </div>

        <div className="dashboard-card">
          <h2>WhatsApp Inbox</h2>
          <p>Shared inbox for clinic conversations.</p>
        </div>

        <div className="dashboard-card">
          <h2>Campaigns</h2>
          <p>Send WhatsApp marketing campaigns.</p>
        </div>
      </section>
    </main>
  );
}
