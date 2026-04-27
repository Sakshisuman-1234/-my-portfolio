import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, User, Menu, X, Rocket, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDashboard = location.pathname.startsWith('/dashboard');
  const isAuthPage = location.pathname === '/login';

  if (isAuthPage) return null;

  const handleLogout = () => { logout(); navigate('/'); };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/projects', label: 'Projects' },
    { path: '/experience', label: 'Experience' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${isDashboard ? 'dashboard-nav' : ''}`}>
      <div className="nav-inner">
        <Link to="/" className="nav-logo">
          <motion.div 
            className="logo-mark"
            whileHover={{ rotate: 15, scale: 1.1 }}
          >
            <Rocket size={24} color="white" fill="white" />
          </motion.div>
          <span className="logo-text text-gradient">Portfolio</span>
        </Link>

        {!isDashboard && (
          <div className="nav-links desktop-only">
            {navLinks.map(link => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`nav-link-btn ${location.pathname === link.path ? 'active' : ''}`} 
              >
                {link.label}
                {location.pathname === link.path && (
                  <motion.div className="link-dot" layoutId="activeDot" />
                )}
              </Link>
            ))}
          </div>
        )}

        <div className="nav-actions">
          {user ? (
            <>
              {!isDashboard && (
                <Link to="/dashboard" className="btn-nav-pill desktop-only">
                  <LayoutDashboard size={18}/> <span>Dashboard</span>
                </Link>
              )}
              <button className="btn-nav-pill" onClick={handleLogout} title="Logout" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--border)' }}>
                <LogOut size={18}/> <span className="desktop-only">Sign Out</span>
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-nav-pill">
              <User size={18}/> <span>Login</span>
            </Link>
          )}
          {!isDashboard && (
            <button className="nav-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24}/> : <Menu size={24}/>}
            </button>
          )}
        </div>

        <AnimatePresence>
          {menuOpen && !isDashboard && (
            <motion.div 
              className="mobile-nav"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              {navLinks.map(link => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className={`mobile-link ${location.pathname === link.path ? 'active' : ''}`} 
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                  <ChevronRight size={18} opacity={0.5}/>
                </Link>
              ))}
              {user ? (
                <Link to="/dashboard" className="mobile-link" onClick={() => setMenuOpen(false)}>
                  Dashboard <ChevronRight size={18} opacity={0.5}/>
                </Link>
              ) : (
                <Link to="/login" className="mobile-link" onClick={() => setMenuOpen(false)}>
                  Admin Login <ChevronRight size={18} opacity={0.5}/>
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

