import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const navigate = useNavigate();

  // Hàm logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    navigate("/login");
  };

  // Kiểm tra token còn hạn không (JWT)
  const isTokenValid = (jwtToken) => {
    if (!jwtToken) return false;
    try {
      const payload = JSON.parse(atob(jwtToken.split(".")[1])); 
      const now = Date.now() / 1000;
      return payload.exp && payload.exp > now;
    } catch {
      return false;
    }
  };

  // Load token từ localStorage khi refresh
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (savedToken && savedUser && savedUser !== "undefined") {
      if (isTokenValid(savedToken)) {
        const parsedUser = JSON.parse(savedUser);
        setToken(savedToken);
        setUser(parsedUser);
      } else {
        logout();
      }
    }
  }, []);

  // ✅ Hàm login có điều hướng theo role
  const login = (newToken, userData) => {
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(userData));
    setToken(newToken);
    setUser(userData);

    if (userData.role === "ADMIN") {
      navigate("/admin/dashboard");
    } else {
      navigate("/");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isLoggedIn: !!token && isTokenValid(token),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
