import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  User, FolderOpen, Zap, Briefcase, MessageSquare, LogOut,
  Plus, Trash2, Edit2, Save, X, Check, ChevronRight, LayoutDashboard, Rocket, Menu, Send
} from 'lucide-react';
import './Dashboard.css';

// ─── SIDEBAR ───────────────────────────────────────────────────────────────
const navItems = [
  { path: '', label: 'Overview', icon: LayoutDashboard },
  { path: 'profile', label: 'Profile', icon: User },
  { path: 'projects', label: 'Projects', icon: FolderOpen },
  { path: 'skills', label: 'Skills', icon: Zap },
  { path: 'experience', label: 'Experience', icon: Briefcase },
  { path: 'messages', label: 'Messages', icon: MessageSquare },
];

function Sidebar({ mobileOpen, setMobileOpen }) {
  const { logout, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <>
      <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-mark">AM</div>
          <div>
            <div className="sidebar-logo-name">{user?.username || 'Admin'}</div>
            <div className="sidebar-logo-role">Portfolio Manager</div>
          </div>
          <button className="sidebar-close md-only" onClick={() => setMobileOpen(false)}>
            <X size={20}/>
          </button>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(item => {
            const Icon = item.icon;
            const active = location.pathname === `/dashboard/${item.path}` || (item.path === '' && location.pathname === '/dashboard');
            return (
              <Link 
                key={item.path} 
                to={`/dashboard/${item.path}`} 
                className={`sidebar-link ${active ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <Icon size={18}/>
                <span>{item.label}</span>
                {active && <motion.div layoutId="navActive" className="nav-indicator" />}
              </Link>
            );
          })}
        </nav>
        <button className="sidebar-logout" onClick={handleLogout}>
          <LogOut size={18}/> <span>Sign Out</span>
        </button>
      </aside>
      {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)}></div>}
    </>
  );
}

// ─── SHARED COMPONENTS ──────────────────────────────────────────────────────
function PageHeader({ title, subtitle, action }) {
  return (
    <motion.div 
      className="page-header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-sub">{subtitle}</p>}
      </div>
      {action}
    </motion.div>
  );
}

function Card({ children, className = '', delay = 0 }) {
  return (
    <motion.div 
      className={`card ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

// ─── OVERVIEW ───────────────────────────────────────────────────────────────
function Overview() {
  const [stats, setStats] = useState({ projects: 0, skills: 0, messages: 0, unread: 0 });
  const [backendStatus, setBackendStatus] = useState('checking');

  useEffect(() => {
    const fetch = async () => {
      try {
        const [projects, skills, messages] = await Promise.all([
          axios.get('/api/projects').then(r => r.data).catch(() => []),
          axios.get('/api/skills').then(r => r.data).catch(() => []),
          axios.get('/api/messages').then(r => r.data).catch(() => []),
        ]);
        setStats({
          projects: projects.length,
          skills: skills.length,
          messages: messages.length,
          unread: messages.filter(m => !m.read).length
        });
        setBackendStatus('online');
      } catch (err) {
        setBackendStatus('offline');
        console.error("Dashboard stats error:", err);
      }
    };
    fetch();
  }, []);

  const statCards = [
    { label: 'Projects', value: stats.projects || 0, icon: FolderOpen },
    { label: 'Skills', value: stats.skills || 0, icon: Zap },
    { label: 'Messages', value: stats.messages || 0, icon: MessageSquare },
    { label: 'Unread', value: stats.unread || 0, icon: MessageSquare },
  ];

  return (
    <div>
      <PageHeader 
        title="Dashboard" 
        subtitle="System Status & Analytics"
        action={
          <div className={`backend-status ${backendStatus}`}>
            <span className="status-dot"></span>
            {backendStatus === 'online' ? 'System Online' : backendStatus === 'offline' ? 'System Offline' : 'Checking...'}
          </div>
        }
      />
      <div className="stats-grid">
        {statCards.map((s, i) => (
          <Card key={s.label} delay={i * 0.1}>
            <div className="stat-card">
              <div className="stat-icon"><s.icon size={24}/></div>
              <div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 0.5 }}
      >
        <h2 className="section-h2">Quick Access</h2>
        <div className="quick-grid">
          {navItems.slice(1).map((item, i) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} to={`/dashboard/${item.path}`} className="quick-card glass glow-hover">
                <Icon size={20} color="var(--accent)"/>
                <span>{item.label}</span>
                <ChevronRight size={16} className="ml-auto"/>
              </Link>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

// ─── PROFILE EDITOR ─────────────────────────────────────────────────────────
function ProfileEditor() {
  const [form, setForm] = useState({});
  const [saved, setSaved] = useState(false);
  useEffect(() => { axios.get('/api/profile').then(r => setForm(r.data || {})); }, []);
  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const submit = async e => {
    e.preventDefault();
    await axios.put('/api/profile', form);
    setSaved(true); setTimeout(() => setSaved(false), 2000);
  };
  const fields = [
    { name: 'name', label: 'Full Name', type: 'text' },
    { name: 'title', label: 'Professional Title', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'phone', label: 'Phone', type: 'tel' },
    { name: 'location', label: 'Location', type: 'text' },
    { name: 'github', label: 'GitHub URL', type: 'url' },
    { name: 'linkedin', label: 'LinkedIn URL', type: 'url' },
    { name: 'twitter', label: 'Twitter URL', type: 'url' },
    { name: 'website', label: 'Website URL', type: 'url' },
  ];
  return (
    <div>
      <PageHeader title="Public Profile" subtitle="Update your personal branding information"/>
      <Card>
        <form onSubmit={submit} className="editor-form">
          <div className="form-grid">
            {fields.map(f => (
              <div key={f.name} className="form-field">
                <label>{f.label}</label>
                <input type={f.type} name={f.name} value={form[f.name] || ''} onChange={handle} placeholder={f.label}/>
              </div>
            ))}
          </div>
          <div className="form-field full-width">
            <label>Professional Bio</label>
            <textarea name="bio" rows={6} value={form.bio || ''} onChange={handle} placeholder="Write a compelling bio…"/>
          </div>
          <motion.button 
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className={`save-btn ${saved ? 'saved' : ''} btn-primary`}
          >
            {saved ? <><Check size={18}/> Changes Saved</> : <><Save size={18}/> Update Profile</>}
          </motion.button>
        </form>
      </Card>
    </div>
  );
}

// ─── PROJECTS MANAGER ────────────────────────────────────────────────────────
function ProjectsManager() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const load = () => axios.get('/api/projects').then(r => setItems(r.data));
  useEffect(() => { load(); }, []);

  const startEdit = (item) => { setEditing(item?.id || 'new'); setForm(item ? { ...item, tech_stack: item.tech_stack?.join(',') || '' } : { title:'', description:'', tech_stack:'', featured:false }); };
  const cancel = () => { setEditing(null); setForm({}); };
  const handle = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };
  const save = async () => {
    const payload = { ...form, tech_stack: form.tech_stack?.split(',').map(s => s.trim()).filter(Boolean) };
    if (editing === 'new') await axios.post('/api/projects', payload);
    else await axios.put(`/api/projects/${editing}`, payload);
    load(); cancel();
  };
  const del = async (id) => { if (window.confirm('Delete this project permanently?')) { await axios.delete(`/api/projects/${id}`); load(); } };

  return (
    <div>
      <PageHeader 
        title="Portfolio Projects" 
        subtitle={`${items.length} projects published`} 
        action={<button className="btn-primary" onClick={() => startEdit(null)}><Plus size={18}/> New Project</button>}
      />
      
      <AnimatePresence>
        {editing && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card className="editor-card">
              <h3 className="editor-title">{editing === 'new' ? 'Initialize New Project' : 'Edit Project Details'}</h3>
              <div className="form-grid">
                {[['title','Project Title'],['description','Short Description'],['tech_stack','Technologies (CSV)'],['image_url','Cover Image URL'],['live_url','Live Preview URL'],['github_url','Source Code URL']].map(([name, label]) => (
                  <div key={name} className="form-field">
                    <label>{label}</label>
                    <input name={name} value={form[name] || ''} onChange={handle} placeholder={label}/>
                  </div>
                ))}
              </div>
              <div className="form-check" style={{ margin: '1.5rem 0' }}>
                <label>
                  <input type="checkbox" name="featured" checked={!!form.featured} onChange={handle}/> 
                  <span>Highlight as Featured Project</span>
                </label>
              </div>
              <div className="editor-actions">
                <button className="btn-primary" onClick={save}><Save size={16}/> Save Changes</button>
                <button className="cancel-btn" onClick={cancel}>Cancel</button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="items-list">
        {items.map((item, i) => (
          <Card key={item.id} className="list-card" delay={i * 0.05}>
            <div className="list-item">
              <div className="list-icon glass">
                {['🚀','📱','🎨','🛒','🤖','📊'][item.id%6]}
              </div>
              <div className="list-body">
                <div className="list-title">
                  {item.title} 
                  {item.featured && <span className="badge-feat">Featured</span>}
                </div>
                <div className="list-meta">{item.tech_stack?.join(' • ')}</div>
              </div>
              <div className="list-actions">
                <button className="icon-btn edit" onClick={() => startEdit(item)}><Edit2 size={16}/></button>
                <button className="icon-btn del" onClick={() => del(item.id)}><Trash2 size={16}/></button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── SKILLS MANAGER ──────────────────────────────────────────────────────────
function SkillsManager() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const load = () => axios.get('/api/skills').then(r => setItems(r.data));
  useEffect(() => { load(); }, []);

  const startEdit = (item) => { setEditing(item?.id || 'new'); setForm(item || { name:'', category:'Frontend', level:80 }); };
  const cancel = () => { setEditing(null); setForm({}); };
  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const save = async () => {
    if (editing === 'new') await axios.post('/api/skills', form);
    else await axios.put(`/api/skills/${editing}`, form);
    load(); cancel();
  };
  const del = async (id) => { if (window.confirm('Delete this skill?')) { await axios.delete(`/api/skills/${id}`); load(); } };
  const cats = ['Frontend', 'Backend', 'Database', 'DevOps', 'Design', 'Other'];

  return (
    <div>
      <PageHeader 
        title="Technical Skills" 
        subtitle="Manage your expertise levels" 
        action={<button className="btn-primary" onClick={() => startEdit(null)}><Plus size={18}/> Add Skill</button>}
      />
      
      {editing && (
        <Card className="editor-card">
          <h3 className="editor-title">{editing === 'new' ? 'New Skill' : 'Edit Skill'}</h3>
          <div className="form-grid">
            <div className="form-field"><label>Skill Name</label><input name="name" value={form.name||''} onChange={handle}/></div>
            <div className="form-field">
              <label>Category</label>
              <select name="category" value={form.category||'Frontend'} onChange={handle}>
                {cats.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="form-field full-width" style={{ margin: '1rem 0' }}>
            <label>Expertise Level ({form.level||80}%)</label>
            <input type="range" name="level" min={0} max={100} value={form.level||80} onChange={handle}/>
          </div>
          <div className="editor-actions">
            <button className="btn-primary" onClick={save}><Save size={16}/> Save Skill</button>
            <button className="cancel-btn" onClick={cancel}>Cancel</button>
          </div>
        </Card>
      )}

      <div className="items-list">
        {items.map((item, i) => (
          <Card key={item.id} className="list-card" delay={i * 0.05}>
            <div className="list-item">
              <div className="list-body">
                <div className="list-title">{item.name} <span className="badge-feat" style={{ background: 'var(--accent)', color: 'white' }}>{item.category}</span></div>
                <div className="skill-bar" style={{ marginTop: '1rem' }}>
                  <div className="skill-fill" style={{ width:`${item.level}%` }}></div>
                </div>
              </div>
              <span className="stat-value" style={{ fontSize: '1.25rem', marginLeft: '2rem' }}>{item.level}%</span>
              <div className="list-actions">
                <button className="icon-btn edit" onClick={() => startEdit(item)}><Edit2 size={16}/></button>
                <button className="icon-btn del" onClick={() => del(item.id)}><Trash2 size={16}/></button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── EXPERIENCE MANAGER ──────────────────────────────────────────────────────
function ExperienceManager() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const load = () => axios.get('/api/experience').then(r => setItems(r.data));
  useEffect(() => { load(); }, []);

  const startEdit = (item) => { setEditing(item?.id || 'new'); setForm(item || { company:'', role:'', start_date:'', end_date:'', description:'', current:false }); };
  const cancel = () => { setEditing(null); setForm({}); };
  const handle = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };
  const save = async () => {
    if (editing === 'new') await axios.post('/api/experience', form);
    else await axios.put(`/api/experience/${editing}`, form);
    load(); cancel();
  };
  const del = async (id) => { if (window.confirm('Remove this position?')) { await axios.delete(`/api/experience/${id}`); load(); } };

  return (
    <div>
      <PageHeader 
        title="Work History" 
        subtitle="Manage your professional timeline" 
        action={<button className="btn-primary" onClick={() => startEdit(null)}><Plus size={18}/> Add Experience</button>}
      />
      
      {editing && (
        <Card className="editor-card">
          <h3 className="editor-title">{editing === 'new' ? 'Add Experience' : 'Edit Experience'}</h3>
          <div className="form-grid">
            {[['company','Company/Organization'],['role','Role Title'],['start_date','Start Date (YYYY-MM)'],['end_date','End Date (YYYY-MM)']].map(([name,label]) => (
              <div key={name} className="form-field"><label>{label}</label><input name={name} value={form[name]||''} onChange={handle} placeholder={label}/></div>
            ))}
          </div>
          <div className="form-field full-width" style={{ margin: '1rem 0' }}>
            <label>Position Description</label>
            <textarea name="description" rows={4} value={form.description||''} onChange={handle} placeholder="Describe your impact and responsibilities…"/>
          </div>
          <div className="form-check" style={{ marginBottom: '1.5rem' }}>
            <label><input type="checkbox" name="current" checked={!!form.current} onChange={handle}/> I currently work here</label>
          </div>
          <div className="editor-actions">
            <button className="btn-primary" onClick={save}><Save size={16}/> Save Position</button>
            <button className="cancel-btn" onClick={cancel}>Cancel</button>
          </div>
        </Card>
      )}

      <div className="items-list">
        {items.map((item, i) => (
          <Card key={item.id} className="list-card" delay={i * 0.05}>
            <div className="list-item">
              <div className="list-body">
                <div className="list-title">{item.role} @ {item.company} {item.current && <span className="badge-live">Current</span>}</div>
                <div className="list-meta">{item.start_date} — {item.current ? 'Present' : item.end_date}</div>
              </div>
              <div className="list-actions">
                <button className="icon-btn edit" onClick={() => startEdit(item)}><Edit2 size={16}/></button>
                <button className="icon-btn del" onClick={() => del(item.id)}><Trash2 size={16}/></button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── MESSAGES ────────────────────────────────────────────────────────────────
function Messages() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const load = () => axios.get('/api/messages').then(r => setItems(r.data));
  useEffect(() => { load(); }, []);
  const open = async (item) => {
    setSelected(item);
    if (!item.read) { await axios.put(`/api/messages/${item.id}/read`); load(); }
  };
  const del = async (id) => { if(window.confirm('Delete message?')) { await axios.delete(`/api/messages/${id}`); load(); setSelected(null); } };

  return (
    <div>
      <PageHeader title="Inbox" subtitle={`${items.filter(m=>!m.read).length} unread inquiries`}/>
      <div className="messages-layout">
        <div className="messages-list-card">
          {items.length === 0 ? <Card className="empty-state">No inquiries yet.</Card> : items.map(msg => (
            <motion.div 
              key={msg.id} 
              className={`msg-item card ${selected?.id === msg.id ? 'selected' : ''} ${!msg.read ? 'unread' : ''}`} 
              onClick={() => open(msg)}
              style={{ marginBottom: '0.5rem', cursor: 'pointer', padding: '1.25rem' }}
              whileHover={{ x: 5 }}
            >
              <div className="msg-from">
                {msg.name}
                {!msg.read && <span className="badge-dot" style={{ width: 8, height: 8, marginLeft: 8 }} />}
              </div>
              <div className="msg-preview">{msg.subject || msg.message.slice(0,60)}…</div>
              <div className="msg-date">{new Date(msg.created_at).toLocaleDateString()}</div>
            </motion.div>
          ))}
        </div>
        
        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div 
              key={selected.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Card className="msg-detail-card">
                <div className="msg-detail-header">
                  <div>
                    <h3 className="stat-value" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{selected.subject || 'Inquiry from ' + selected.name}</h3>
                    <p className="msg-detail-from">From: {selected.name} &lt;{selected.email}&gt;</p>
                    <p className="msg-detail-date">{new Date(selected.created_at).toLocaleString()}</p>
                  </div>
                  <div className="list-actions">
                    <button className="icon-btn del" onClick={() => del(selected.id)}><Trash2 size={20}/></button>
                  </div>
                </div>
                <div className="msg-body" style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '12px' }}>
                  {selected.message}
                </div>
                <a href={`mailto:${selected.email}`} className="btn-primary" style={{ marginTop: '2rem' }}>
                  <Send size={18}/> Reply via Email
                </a>
              </Card>
            </motion.div>
          ) : (
            <Card className="msg-detail-card empty-state-card">
              <div className="empty-state">
                <MessageSquare size={48} color="var(--border)" style={{ marginBottom: '1rem' }}/>
                <p>Select a message to view details</p>
              </div>
            </Card>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── MAIN DASHBOARD ──────────────────────────────────────────────────────────
export default function Dashboard() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="dashboard">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/>
      <main className="dashboard-main">
        <header className="dashboard-mobile-nav md-only">
          <button className="nav-toggle" onClick={() => setMobileOpen(true)}>
            <Menu size={24}/>
          </button>
          <span className="mobile-logo-text">Dashboard</span>
        </header>
        <Routes>
          <Route path="/" element={<Overview/>}/>
          <Route path="/profile" element={<ProfileEditor/>}/>
          <Route path="/projects" element={<ProjectsManager/>}/>
          <Route path="/skills" element={<SkillsManager/>}/>
          <Route path="/experience" element={<ExperienceManager/>}/>
          <Route path="/messages" element={<Messages/>}/>
        </Routes>
      </main>
    </div>
  );
}
