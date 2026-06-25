import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const ClinicAuthContext = createContext(null);

export function ClinicAuthProvider({ children }) {
  const [clinic, setClinic] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("clinic_session");

    if (saved) {
      setClinic(JSON.parse(saved));
    }

    setLoading(false);
  }, []);

  async function login(email, password) {
    const { data, error } = await supabase
      .from("clinics")
      .select("id, clinic_name, email, phone")
      .eq("email", email.trim())
      .eq("password", password)
      .maybeSingle();

    if (error) {
      console.error(error);
      throw new Error(error.message);
    }

    if (!data) {
      throw new Error("Invalid email or password");
    }

    localStorage.setItem("clinic_session", JSON.stringify(data));
    setClinic(data);

    return data;
  }

  function logout() {
    localStorage.removeItem("clinic_session");
    setClinic(null);
  }

  return (
    <ClinicAuthContext.Provider
      value={{
        clinic,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </ClinicAuthContext.Provider>
  );
}

export function useClinicAuth() {
  return useContext(ClinicAuthContext);
}
