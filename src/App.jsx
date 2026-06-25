import { ClinicAuthProvider } from "./context/ClinicAuthContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function AppContent() {
  const savedClinic = localStorage.getItem("clinic_session");

  if (!savedClinic) {
    return <Login />;
  }

  return <Dashboard />;
}

function App() {
  return (
    <ClinicAuthProvider>
      <AppContent />
    </ClinicAuthProvider>
  );
}

export default App;
