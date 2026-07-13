import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("risksetu_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData) => {
    const defaultData = {
      name: "Dr. Aravind",
      role: "PHC Doctor",
      id: "DOC-9874",
      ...userData
    };
    setUser(defaultData);
    localStorage.setItem("risksetu_user", JSON.stringify(defaultData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("risksetu_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
