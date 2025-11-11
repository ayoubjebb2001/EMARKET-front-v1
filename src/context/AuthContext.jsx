import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { toast } from "react-toastify";

const AuthContext = createContext(null);

const LS_TOKEN_KEY = "auth.jwt";
const LS_USER_KEY = "auth.user";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem(LS_TOKEN_KEY);
      const storedUser = localStorage.getItem(LS_USER_KEY);
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
        localStorage.removeItem(LS_TOKEN_KEY);
        localStorage.removeItem(LS_USER_KEY);
        toast.error(error.message);
        
    }
    setInitializing(false);
  }, []);

  const login = useCallback((jwt, userData) => {
    setToken(jwt);
    setUser(userData);
    try {
      localStorage.setItem(LS_TOKEN_KEY, jwt);
      localStorage.setItem(LS_USER_KEY, JSON.stringify(userData));
    } catch (error) {
      toast.error(error.message);
    }
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    try {
      localStorage.removeItem(LS_TOKEN_KEY);
      localStorage.removeItem(LS_USER_KEY);
    } catch (error) {
        toast.error(error.message);
    }
  }, []);

  const value = {
    token,
    user,
    authenticated: !!token,
    initializing,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}