import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { AIProvider } from "./context/AIContext.jsx";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import PsikiaterList from "./components/PsikiaterList";
import PsikiaterForm from "./components/PsikiaterForm";
import Konsultasi from './components/Konsultasi';
import AIChat from './components/AIChat';
import ProtectedRoute from "./components/ProtectedRoute";

// Psikiater Management Component - HANYA untuk ADMIN
const PsikiaterManagement = () => {
  const [editingPsikiater, setEditingPsikiater] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const { user } = useAuth();

  // Jika bukan admin, redirect ke halaman psikiater biasa
  if (user?.role !== "admin") {
    return <Navigate to="/psikiater" replace />;
  }

  const handleEdit = (psikiater) => {
    setEditingPsikiater(psikiater);
    setShowForm(true);
  };

  const handleSave = () => {
    setEditingPsikiater(null);
    setShowForm(false);
    setRefresh((prev) => prev + 1);
  };

  const handleCancel = () => {
    setEditingPsikiater(null);
    setShowForm(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-800">
          {showForm ? "Form Psikiater" : "Management Data Psikiater"}
        </h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            + Tambah Psikiater
          </button>
        )}
      </div>

      <div className="grid gap-8">
        {showForm ? (
          <PsikiaterForm
            editingPsikiater={editingPsikiater}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        ) : (
          <PsikiaterList onEdit={handleEdit} refresh={refresh} />
        )}
      </div>
    </div>
  );
};

// Psikiater List Page - untuk USER BIASA
const PsikiaterPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Daftar Psikiater</h2>
        <p className="text-gray-600">Pilih psikiater profesional untuk konsultasi</p>
      </div>
      <PsikiaterList />
    </div>
  );
};

// Layout dengan Sidebar
const LayoutWithSidebar = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar Dropdown */}
      <Sidebar 
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
        onClose={closeSidebar}
      />
      
      {/* Main Content */}
      <div className="transition-all duration-300">
        {/* Header dengan Tombol Toggle Sidebar */}
        <header className="sticky top-0 bg-white shadow-sm z-30">
          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Tombol Toggle Sidebar */}
              <button
                onClick={toggleSidebar}
                className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              
              {/* Logo */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">M</span>
                </div>
                <span className="text-lg font-bold text-gray-800">MindCare</span>
              </div>
            </div>
            
            {/* User Info di Header */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Dukungan Kesehatan Mental</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4">
          {children}
        </main>
      </div>
    </div>
  );
};

// Main Layout Component
const MainLayout = () => {
  const { user, logout } = useAuth();

  return (
    <LayoutWithSidebar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/psikiater" element={<PsikiaterPage />} />
        <Route path="/konsultasi" element={
          <ProtectedRoute>
            <Konsultasi />
          </ProtectedRoute>
        } />
        <Route path="/ai-chat" element={
          <ProtectedRoute>
            <AIChat />
          </ProtectedRoute>
        } />
        <Route path="/psikiater-management" element={
          <ProtectedRoute>
            <PsikiaterManagement />
          </ProtectedRoute>
        } />
        {/* Redirect untuk route yang tidak ditemukan */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </LayoutWithSidebar>
  );
};

function App() {
  return (
    <AuthProvider>
      <AIProvider>
        <Router>
          <div className="min-h-screen bg-gray-100">
            <Routes>
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<RegisterForm />} />
              <Route path="/*" element={<MainLayout />} />
            </Routes>
          </div>
        </Router>
      </AIProvider>
    </AuthProvider>
  );
}

export default App;