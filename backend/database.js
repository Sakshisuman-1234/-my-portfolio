const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'portfolio.db'));

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'admin',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    title TEXT,
    bio TEXT,
    avatar_url TEXT,
    email TEXT,
    phone TEXT,
    location TEXT,
    github TEXT,
    linkedin TEXT,
    twitter TEXT,
    website TEXT,
    resume_url TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    tech_stack TEXT,
    image_url TEXT,
    live_url TEXT,
    github_url TEXT,
    featured INTEGER DEFAULT 0,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT,
    level INTEGER DEFAULT 80,
    icon TEXT,
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS experience (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    start_date TEXT,
    end_date TEXT,
    description TEXT,
    current INTEGER DEFAULT 0,
    sort_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    read INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed default data if empty
const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get();
if (userCount.count === 0) {
  const bcrypt = require('bcryptjs');
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)').run('admin', 'admin@portfolio.com', hashedPassword, 'admin');

  db.prepare(`INSERT INTO profile (name, title, bio, email, github, linkedin) VALUES (?, ?, ?, ?, ?, ?)`).run(
    'Alex Morgan',
    'Full Stack Developer & Designer',
    'Passionate developer crafting beautiful digital experiences. I blend technical expertise with design sensibility to build products people love.',
    'alex@portfolio.com',
    'https://github.com',
    'https://linkedin.com'
  );

  const insertProject = db.prepare('INSERT INTO projects (title, description, tech_stack, featured, sort_order) VALUES (?, ?, ?, ?, ?)');
  insertProject.run('E-Commerce Platform', 'A full-featured online store with payments, inventory management, and analytics dashboard.', 'React,Node.js,PostgreSQL,Stripe', 1, 1);
  insertProject.run('AI Chat Application', 'Real-time chat app powered by AI, with conversation memory and custom personas.', 'Next.js,OpenAI,WebSockets,Redis', 1, 2);
  insertProject.run('Design System', 'A comprehensive component library with 100+ components, dark mode, and accessibility built-in.', 'React,TypeScript,Storybook,CSS', 1, 3);
  insertProject.run('Task Management App', 'Kanban-style project management with team collaboration and deadline tracking.', 'Vue.js,Express,SQLite,JWT', 0, 4);

  const insertSkill = db.prepare('INSERT INTO skills (name, category, level, sort_order) VALUES (?, ?, ?, ?)');
  insertSkill.run('React', 'Frontend', 95, 1);
  insertSkill.run('TypeScript', 'Frontend', 88, 2);
  insertSkill.run('Node.js', 'Backend', 90, 3);
  insertSkill.run('Python', 'Backend', 82, 4);
  insertSkill.run('PostgreSQL', 'Database', 85, 5);
  insertSkill.run('AWS', 'DevOps', 75, 6);
  insertSkill.run('Figma', 'Design', 80, 7);
  insertSkill.run('Docker', 'DevOps', 78, 8);

  const insertExp = db.prepare('INSERT INTO experience (company, role, start_date, end_date, description, current, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)');
  insertExp.run('TechCorp Inc.', 'Senior Full Stack Engineer', '2022-01', null, 'Leading frontend architecture for flagship SaaS product. Built microservices infrastructure serving 500k+ users.', 1, 1);
  insertExp.run('StartupXYZ', 'Full Stack Developer', '2020-03', '2021-12', 'Built MVP from scratch to 10k users. Implemented CI/CD pipelines and reduced deployment time by 60%.', 0, 2);
  insertExp.run('DigitalAgency', 'Frontend Developer', '2018-06', '2020-02', 'Developed responsive web applications for 20+ clients across various industries.', 0, 3);
}

module.exports = db;
