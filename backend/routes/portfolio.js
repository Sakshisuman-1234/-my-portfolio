const express = require('express');
const db = require('../database');
const { authenticate } = require('../middleware/auth');
const router = express.Router();

// Helper to handle tech stack strings
const formatTechStack = (ts) => {
  if (Array.isArray(ts)) return ts.join(',');
  return ts || '';
};

// --- PROFILE ---
router.get('/profile', (req, res) => {
  try {
    const profile = db.prepare('SELECT * FROM profile LIMIT 1').get();
    res.json(profile || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/profile', authenticate, (req, res) => {
  const { name, title, bio, email, phone, location, github, linkedin, twitter, website } = req.body;
  try {
    const existing = db.prepare('SELECT id FROM profile LIMIT 1').get();
    if (existing) {
      db.prepare(`UPDATE profile SET name=?, title=?, bio=?, email=?, phone=?, location=?, github=?, linkedin=?, twitter=?, website=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`)
        .run(name, title, bio, email, phone, location, github, linkedin, twitter, website, existing.id);
    } else {
      db.prepare(`INSERT INTO profile (name, title, bio, email, phone, location, github, linkedin, twitter, website) VALUES (?,?,?,?,?,?,?,?,?,?)`)
        .run(name, title, bio, email, phone, location, github, linkedin, twitter, website);
    }
    res.json({ message: 'Profile updated.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- PROJECTS ---
router.get('/projects', (req, res) => {
  try {
    const projects = db.prepare('SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC').all();
    res.json(projects.map(p => ({ ...p, tech_stack: p.tech_stack ? p.tech_stack.split(',') : [] })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/projects', authenticate, (req, res) => {
  const { title, description, tech_stack, image_url, live_url, github_url, featured, sort_order } = req.body;
  try {
    const result = db.prepare('INSERT INTO projects (title, description, tech_stack, image_url, live_url, github_url, featured, sort_order) VALUES (?,?,?,?,?,?,?,?)')
      .run(title, description, formatTechStack(tech_stack), image_url, live_url, github_url, featured ? 1 : 0, sort_order || 0);
    res.status(201).json({ id: result.lastInsertRowid, message: 'Project created.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/projects/:id', authenticate, (req, res) => {
  const { title, description, tech_stack, image_url, live_url, github_url, featured, sort_order } = req.body;
  try {
    db.prepare('UPDATE projects SET title=?, description=?, tech_stack=?, image_url=?, live_url=?, github_url=?, featured=?, sort_order=? WHERE id=?')
      .run(title, description, formatTechStack(tech_stack), image_url, live_url, github_url, featured ? 1 : 0, sort_order || 0, req.params.id);
    res.json({ message: 'Project updated.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/projects/:id', authenticate, (req, res) => {
  try {
    db.prepare('DELETE FROM projects WHERE id=?').run(req.params.id);
    res.json({ message: 'Project deleted.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- SKILLS ---
router.get('/skills', (req, res) => {
  try {
    const skills = db.prepare('SELECT * FROM skills ORDER BY sort_order ASC').all();
    res.json(skills);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/skills', authenticate, (req, res) => {
  const { name, category, level, icon, sort_order } = req.body;
  try {
    const result = db.prepare('INSERT INTO skills (name, category, level, icon, sort_order) VALUES (?,?,?,?,?)').run(name, category, level || 80, icon, sort_order || 0);
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/skills/:id', authenticate, (req, res) => {
  const { name, category, level, icon, sort_order } = req.body;
  try {
    db.prepare('UPDATE skills SET name=?, category=?, level=?, icon=?, sort_order=? WHERE id=?').run(name, category, level, icon, sort_order, req.params.id);
    res.json({ message: 'Skill updated.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/skills/:id', authenticate, (req, res) => {
  try {
    db.prepare('DELETE FROM skills WHERE id=?').run(req.params.id);
    res.json({ message: 'Skill deleted.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- EXPERIENCE ---
router.get('/experience', (req, res) => {
  try {
    const exp = db.prepare('SELECT * FROM experience ORDER BY sort_order ASC, start_date DESC').all();
    res.json(exp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/experience', authenticate, (req, res) => {
  const { company, role, start_date, end_date, description, current, sort_order } = req.body;
  try {
    const result = db.prepare('INSERT INTO experience (company, role, start_date, end_date, description, current, sort_order) VALUES (?,?,?,?,?,?,?)').run(company, role, start_date, end_date, description, current ? 1 : 0, sort_order || 0);
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/experience/:id', authenticate, (req, res) => {
  const { company, role, start_date, end_date, description, current, sort_order } = req.body;
  try {
    db.prepare('UPDATE experience SET company=?, role=?, start_date=?, end_date=?, description=?, current=?, sort_order=? WHERE id=?').run(company, role, start_date, end_date, description, current ? 1 : 0, sort_order, req.params.id);
    res.json({ message: 'Experience updated.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/experience/:id', authenticate, (req, res) => {
  try {
    db.prepare('DELETE FROM experience WHERE id=?').run(req.params.id);
    res.json({ message: 'Experience deleted.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- MESSAGES / CONTACT ---
router.post('/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: 'Name, email, and message are required.' });
  try {
    db.prepare('INSERT INTO messages (name, email, subject, message) VALUES (?,?,?,?)').run(name, email, subject, message);
    res.status(201).json({ message: 'Message sent successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/messages', authenticate, (req, res) => {
  try {
    const msgs = db.prepare('SELECT * FROM messages ORDER BY created_at DESC').all();
    res.json(msgs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/messages/:id/read', authenticate, (req, res) => {
  try {
    db.prepare('UPDATE messages SET read=1 WHERE id=?').run(req.params.id);
    res.json({ message: 'Marked as read.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/messages/:id', authenticate, (req, res) => {
  try {
    db.prepare('DELETE FROM messages WHERE id=?').run(req.params.id);
    res.json({ message: 'Message deleted.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
