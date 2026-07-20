import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_API_URL } from "../config";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem("token") || sessionStorage.getItem("token") || null,
  );

  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      const storedUser =
        localStorage.getItem("user") || sessionStorage.getItem("user");
      if (storedUser) setUser(JSON.parse(storedUser));
    }

    setLoading(false);

    const interceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (
          error.response &&
          error.response.status === 403 &&
          error.response.data.message.includes("bloacked")
        ) {
          logoutUser();
        }

        return Promise.reject(error);
      },
    );

    return () => axios.interceptors.response.eject(interceptor);
  }, [token]);

  // User register functionality
  const registerUser = async (userData) => {
    try {
      const res = await axios.post(
        `${BACKEND_API_URL}/api/auth/register`,
        userData,
      );

      return { success: true, message: res.data.message };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Registration failed",
      };
    }
  };

  // User login functionality
  const loginUser = async (email, password) => {
    try {
      const res = await axios.post(`${BACKEND_API_URL}/api/auth/login`, {
        email,
        password,
      });
      const { token, user } = res.data;
      setToken(token);
      setUser(user);

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Login failed",
      };
    }
  };

  // Logout user functionality
  const logoutUser = async () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  // Refresh user details functionality
  const refreshUser = async () => {
    if (!token) return;

    try {
      const res = await axios.get(`${BACKEND_API_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        const updatedUser = res.data.user;
        setUser(updatedUser);
        const storage = localStorage.getItem("token")
          ? localStorage
          : sessionStorage;

        storage.setItem("user", JSON.stringify(updatedUser));
      }
    } catch (err) {
      console.error("Failed to refresh the user", err);
    }
  };

  const authContextValue = {
    user,
    setUser,
    token,
    loading,
    registerUser,
    loginUser,
    logoutUser,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
