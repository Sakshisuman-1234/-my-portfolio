import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';
import './Home.css';

const useData = (url) => {
  const [data, setData] = React.useState(null);
  React.useEffect(() => { axios.get(url).then(r => setData(r.data)).catch(() => {}); }, [url]);
  return data;
};

export default function ContactPage() {
  const profile = useData('/api/profile');
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault(); setLoading(true); setStatus('');
    try {
      await axios.post('/api/contact', form);
      setStatus('success'); setForm({ name:'', email:'', subject:'', message:'' });
      setTimeout(() => setStatus(''), 5000);
    } catch { setStatus('error'); }
    finally { setLoading(false); }
  };

  return (
    <main className="main-content">
      <section className="section">
        <div className="section-inner">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '8rem' }}
          >
            <span className="section-tag">Contact</span>
            <h1 className="section-title">Let's Create Something Amazing</h1>
            <p className="hero-bio">Whether you have a specific project in mind or just want to explore the possibilities, I'm here to help you navigate the digital landscape.</p>
          </motion.div>

          <div className="contact-layout" style={{ gridTemplateColumns: '1fr 1.5fr', gap: '8rem' }}>
            <motion.div 
              className="contact-info"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="contact-h3" style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2.5rem', color: 'var(--text-primary)' }}>Reach Out</h2>
              
              <div className="contact-details" style={{ gap: '1.5rem' }}>
                <a href={`mailto:${profile?.email}`} className="contact-card glass glow-hover" style={{ padding: '1.75rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ width: '48px', height: '48px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)' }}>
                    <Mail size={22}/>
                  </div>
                  <div>
                    <span className="contact-label">Email Address</span>
                    <span className="contact-val" style={{ fontSize: '1.1rem', fontWeight: 700 }}>{profile?.email || 'hello@morgan.dev'}</span>
                  </div>
                </a>
                
                <div className="contact-card glass" style={{ padding: '1.75rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ width: '48px', height: '48px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                    <MapPin size={22}/>
                  </div>
                  <div>
                    <span className="contact-label">Working From</span>
                    <span className="contact-val" style={{ fontSize: '1.1rem', fontWeight: 700 }}>{profile?.location || 'San Francisco, CA'}</span>
                  </div>
                </div>

                <div className="contact-card glass" style={{ padding: '1.75rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ width: '48px', height: '48px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning)' }}>
                    <MessageSquare size={22}/>
                  </div>
                  <div>
                    <span className="contact-label">Social Availability</span>
                    <span className="contact-val" style={{ fontSize: '1.1rem', fontWeight: 700 }}>Available for Chat</span>
                  </div>
                </div>
              </div>

              <div className="hero-social" style={{ marginTop: '4rem', gap: '1.5rem', justifyContent: 'flex-start' }}>
                {[
                  { icon: Github, url: profile?.github },
                  { icon: Linkedin, url: profile?.linkedin },
                  { icon: Twitter, url: profile?.twitter }
                ].filter(s => s.url).map((s, i) => (
                  <a key={i} href={s.url} target="_blank" rel="noreferrer" className="social-link" style={{ width: '56px', height: '56px', border: '1px solid var(--border)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <s.icon size={24}/>
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <form onSubmit={submit} className="contact-form glass" style={{ padding: '4rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }}>
                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="form-success" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '1.25rem', borderRadius: '12px', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700 }}>
                      <CheckCircle size={20}/> Your inquiry has been sent!
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="form-error" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', padding: '1.25rem', borderRadius: '12px', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 700 }}>
                      <AlertCircle size={20}/> Something went wrong. Try again.
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <div className="form-row" style={{ gap: '2rem' }}>
                  <div className="form-field">
                    <label style={{ color: 'var(--text-secondary)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.75rem', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Full Name</label>
                    <input name="name" placeholder="Alex Morgan" value={form.name} onChange={handle} required style={{ height: '60px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', padding: '0 1.5rem', fontSize: '1rem', color: 'white' }} />
                  </div>
                  <div className="form-field">
                    <label style={{ color: 'var(--text-secondary)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.75rem', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email Address</label>
                    <input name="email" type="email" placeholder="alex@example.com" value={form.email} onChange={handle} required style={{ height: '60px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', padding: '0 1.5rem', fontSize: '1rem', color: 'white' }} />
                  </div>
                </div>
                <div className="form-field" style={{ marginTop: '2rem' }}>
                  <label style={{ color: 'var(--text-secondary)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.75rem', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Subject</label>
                  <input name="subject" placeholder="New Project Collaboration" value={form.subject} onChange={handle} style={{ height: '60px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', padding: '0 1.5rem', fontSize: '1rem', color: 'white' }} />
                </div>
                <div className="form-field" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
                  <label style={{ color: 'var(--text-secondary)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.75rem', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Message Details</label>
                  <textarea name="message" rows={5} placeholder="I'd love to hear more about your project goals and how I can contribute..." value={form.message} onChange={handle} required style={{ borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', padding: '1.5rem', fontSize: '1rem', color: 'white', resize: 'none' }} />
                </div>
                <motion.button 
                  type="submit" 
                  className="btn-primary" 
                  disabled={loading}
                  whileTap={{ scale: 0.98 }}
                  style={{ width: '100%', height: '65px', fontSize: '1.1rem', fontWeight: 800, borderRadius: '14px' }}
                >
                  {loading ? 'Sending Your Message...' : <><Send size={20}/> Send Message</>}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}

