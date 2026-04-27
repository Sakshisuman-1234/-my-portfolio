import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, ArrowLeft, Lock, Mail, ShieldCheck } from 'lucide-react';
import './Login.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setError(''); 
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Authentication failed. Please check your credentials.');
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="login-bg-grid"></div>
        <div className="login-bg-blob"></div>
      </div>
      
      <motion.div 
        className="login-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/" className="login-back">
          <ArrowLeft size={16}/> Back to site
        </Link>
        
        <div className="login-logo">
          <motion.div 
            className="login-logo-mark"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            style={{ background: '#6366f1', boxShadow: '0 0 30px rgba(99, 102, 241, 0.4)' }}
          >
            AM
          </motion.div>
        </div>
        
        <h1 className="login-title">Admin Access</h1>
        <p className="login-subtitle">Secure access to your portfolio dashboard</p>

        {error && (
          <motion.div 
            className="login-error"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={submit} className="login-form">
          <div className="login-field">
            <label>Email or Username</label>
            <div className="login-input-wrap">
              <Mail size={18} className="input-icon"/>
              <input 
                name="email" 
                type="text" 
                placeholder="admin@portfolio.com" 
                value={form.email} 
                onChange={handle} 
                required 
                autoComplete="email"
              />
            </div>
          </div>
          
          <div className="login-field">
            <label>Password</label>
            <div className="login-input-wrap">
              <Lock size={18} className="input-icon"/>
              <input 
                name="password" 
                type={showPass ? 'text' : 'password'} 
                placeholder="••••••••" 
                value={form.password} 
                onChange={handle} 
                required 
                autoComplete="current-password"
              />
              <button 
                type="button" 
                className="toggle-pass" 
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={18}/> : <Eye size={18}/>}
              </button>
            </div>
          </div>

          <div className="login-hint">
            <ShieldCheck size={14} style={{ marginRight: 6, opacity: 0.6 }}/>
            <span>Demo: <code>admin@portfolio.com</code> / <code>admin123</code></span>
          </div>

          <motion.button 
            type="submit" 
            className="login-btn" 
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? <span className="spinner"></span> : 'Authenticate'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
