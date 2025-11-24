import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Sidebar = ({ activeSection = 'home', isOpen, onToggle, onClose }) => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleKonsultasiClick = () => {
    if (isAuthenticated) {
      navigate('/konsultasi');
    } else {
      navigate('/login');
    }
    onClose();
  };

  const handleAIChatClick = () => {
    if (isAuthenticated) {
      navigate('/ai-chat');
    } else {
      navigate('/login');
    }
    onClose();
  };

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    onClose();
  };

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/');
  };

  const menuItems = [
    { id: 'home', label: 'Beranda', action: () => navigate('/') },
    { id: 'layanan', label: 'Layanan', action: () => scrollToSection('layanan') },
    { id: 'psikiater', label: 'Psikiater', action: () => scrollToSection('psikiater') },
    { id: 'ai-chat', label: 'AI Assistant', action: handleAIChatClick },
  ];

  return (
    <>
      {/* Overlay untuk mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar - Lebih kompak dan responsif */}
      <aside
        className={`fixed top-0 left-0 h-full bg-gradient-to-b from-blue-900 to-indigo-900 text-white shadow-2xl transition-all duration-300 ease-in-out z-50
          ${isOpen ? 'w-72' : 'w-0'} overflow-hidden`}
      >
        <div className="w-72 h-full flex flex-col">
          {/* Header dengan tombol close */}
          <div className="p-4 border-b border-blue-700 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="font-bold text-white text-sm">M</span>
              </div>
              <div>
                <h1 className="text-lg font-bold">MindCare</h1>
                <p className="text-blue-200 text-xs">Dukungan Kesehatan Mental</p>
              </div>
            </div>
            
            {/* Tombol Close */}
            <button
              onClick={onClose}
              className="w-8 h-8 text-blue-200 hover:text-white transition-colors flex items-center justify-center rounded-lg hover:bg-white/10"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* User Info */}
          {isAuthenticated && (
            <div className="px-4 py-3 border-b border-blue-800/50">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-xs font-bold">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm truncate">{user?.name || 'Pengguna'}</p>
                  <p className="text-blue-200 text-xs truncate">{user?.email}</p>
                </div>
              </div>
              {isAdmin && (
                <span className="inline-block mt-2 px-2 py-1 bg-yellow-500/20 text-yellow-300 text-xs rounded-full">
                  Admin
                </span>
              )}
            </div>
          )}

          {/* Navigation Menu */}
          <nav className="flex-1 px-3 py-3 overflow-y-auto">
            <ul className="space-y-1">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={item.action}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors text-sm
                      ${activeSection === item.id
                        ? 'bg-white/10 text-white font-medium'
                        : 'text-blue-100 hover:bg-white/5 hover:text-white'
                      }`}
                  >
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            {/* Admin Panel */}
            {isAuthenticated && isAdmin && (
              <div className="mt-6">
                <p className="px-3 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-2">
                  Admin Panel
                </p>
                <ul className="space-y-1">
                  <li>
                    <Link
                      to="/psikiater-management"
                      onClick={onClose}
                      className="flex items-center space-x-3 px-3 py-2 text-blue-100 rounded-lg hover:bg-white/5 transition-colors text-sm"
                    >
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>Management Psikiater</span>
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </nav>

          {/* Action Buttons */}
          <div className="p-3 border-t border-blue-800/30 space-y-2">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/login"
                  onClick={onClose}
                  className="block w-full px-3 py-2 bg-white text-blue-700 font-medium rounded-lg text-center text-sm shadow-sm hover:shadow-md transition"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  onClick={onClose}
                  className="block w-full px-3 py-2 border border-blue-300 text-blue-200 font-medium rounded-lg text-center text-sm hover:bg-blue-800/30 transition"
                >
                  Daftar
                </Link>
              </>
            ) : (
              <>
                <button
                  onClick={handleKonsultasiClick}
                  className="w-full px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-600 font-medium rounded-lg text-sm hover:opacity-90 transition-opacity"
                >
                  Mulai Konsultasi
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full px-3 py-2 border border-red-400 text-red-300 font-medium rounded-lg text-sm hover:bg-red-500/10 transition"
                >
                  Keluar
                </button>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 pb-3 text-center text-blue-300 text-xs">
            © {new Date().getFullYear()} MindCare
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;