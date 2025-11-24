import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// Pastikan base URL sesuai dengan backend
const API_BASE_URL = 'http://localhost:5000/api'; // Sesuaikan dengan port backend

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    console.log("🔄 checkAuth called");
    console.log("📍 Token from localStorage:", token ? "Exists" : "Missing");
    console.log("📍 User data from localStorage:", userData);

    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        console.log("✅ Parsed user data:", parsedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("❌ Error parsing user data:", error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    } else {
      console.log("❌ No auth data found in localStorage");
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    try {
      console.log("🔐 Login attempt:", { email });
      
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      console.log("📨 Login response status:", response.status);
      
      // Jika response 401, langsung return error
      if (response.status === 401) {
        return {
          success: false,
          message: "Email atau password salah",
        };
      }

      // Jika response bukan 200-299, throw error
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("📨 Login response data:", data);

      if (data.success) {
        const userData = data.data.user;
        const token = data.data.token;

        console.log("✅ Login successful, saving user:", userData);

        // Simpan ke localStorage
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);

        return { 
          success: true, 
          user: userData,
          message: data.message 
        };
      } else {
        console.log("❌ Login failed:", data.message);
        return {
          success: false,
          message: data.message || "Email atau password salah",
        };
      }
    } catch (error) {
      console.error("❌ Login error:", error);
      return {
        success: false,
        message: "Tidak dapat terhubung ke server. Pastikan backend sedang berjalan.",
      };
    }
  };

  const register = async (nama, email, password) => {
    try {
      console.log("📝 Registration attempt:", { nama, email });
      
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nama, email, password }),
      });

      console.log("📨 Registration response status:", response.status);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("📨 Registration response data:", data);

      if (data.success) {
        const userData = data.data.user;
        const token = data.data.token;

        console.log("✅ Registration successful, saving user:", userData);

        // Simpan ke localStorage
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);

        return { 
          success: true, 
          user: userData,
          message: data.message 
        };
      } else {
        console.log("❌ Registration failed:", data.message);
        return {
          success: false,
          message: data.message || "Registrasi gagal",
        };
      }
    } catch (error) {
      console.error("❌ Registration error:", error);
      return {
        success: false,
        message: "Tidak dapat terhubung ke server. Pastikan backend sedang berjalan.",
      };
    }
  };

  const logout = () => {
    console.log("🚪 Logging out user:", user?.email);
    
    // Clear localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    
    // Clear state
    setUser(null);
    
    // Redirect to home
    window.location.href = "/";
  };

  const updateUser = (updatedUserData) => {
    setUser(prevUser => {
      const newUser = { ...prevUser, ...updatedUserData };
      localStorage.setItem("user", JSON.stringify(newUser));
      return newUser;
    });
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
  };

  console.log("🎯 AuthContext value:", {
    user: value.user,
    isAuthenticated: value.isAuthenticated,
    isAdmin: value.isAdmin
  });

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};