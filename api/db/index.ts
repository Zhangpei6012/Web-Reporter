import initSqlJs, { Database } from 'sql.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let db: Database | null = null;

export async function initDatabase(): Promise<Database> {
  if (db) return db;

  const SQL = await initSqlJs();
  
  const dbPath = path.join(__dirname, '../../data', 'zhuanreport.db');
  const dataDir = path.join(__dirname, '../../data');
  
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (fs.existsSync(dbPath)) {
    const buffer = fs.readFileSync(dbPath);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
    createTables(db);
    seedInitialData(db);
  }

  return db;
}

function createTables(db: Database) {
  db.run(`
    CREATE TABLE IF NOT EXISTS reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      html_path TEXT NOT NULL,
      video_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

function seedInitialData(db: Database) {
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.run(
    'INSERT INTO admin_users (username, password) VALUES (?, ?)',
    ['admin', hashedPassword]
  );
}

export function saveDatabase() {
  if (!db) return;
  
  const data = db.export();
  const buffer = Buffer.from(data);
  const dbPath = path.join(__dirname, '../../data', 'zhuanreport.db');
  fs.writeFileSync(dbPath, buffer);
}

export function getDatabase(): Database {
  if (!db) {
    throw new Error('Database not initialized');
  }
  return db;
}

export interface Report {
  id: number;
  title: string;
  html_path: string;
  video_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdminUser {
  id: number;
  username: string;
  password: string;
  created_at: string;
}

export function getAllReports(): Report[] {
  const db = getDatabase();
  const result = db.exec('SELECT * FROM reports ORDER BY id DESC');
  
  if (result.length === 0) return [];
  
  const columns = result[0].columns;
  const values = result[0].values;
  
  return values.map(row => {
    const obj: Record<string, unknown> = {};
    columns.forEach((col, i) => {
      obj[col] = row[i];
    });
    return obj as unknown as Report;
  });
}

export function getReportById(id: number): Report | null {
  const db = getDatabase();
  const result = db.exec('SELECT * FROM reports WHERE id = ?', [id]);
  
  if (result.length === 0 || result[0].values.length === 0) return null;
  
  const columns = result[0].columns;
  const row = result[0].values[0];
  
  const obj: Record<string, unknown> = {};
  columns.forEach((col, i) => {
    obj[col] = row[i];
  });
  
  return obj as unknown as Report;
}

export function createReport(title: string, htmlPath: string, videoUrl?: string): Report {
  const db = getDatabase();
  db.run(
    'INSERT INTO reports (title, html_path, video_url) VALUES (?, ?, ?)',
    [title, htmlPath, videoUrl || null]
  );
  saveDatabase();
  
  const result = db.exec('SELECT last_insert_rowid() as id');
  const id = result[0].values[0][0] as number;
  
  const report = getReportById(id);
  if (!report) {
    throw new Error('创建专报后获取失败');
  }
  return report;
}

export function updateReport(id: number, title?: string, videoUrl?: string): Report | null {
  const db = getDatabase();
  const report = getReportById(id);
  
  if (!report) return null;
  
  const newTitle = title || report.title;
  const newVideoUrl = videoUrl !== undefined ? videoUrl : report.video_url;
  
  db.run(
    'UPDATE reports SET title = ?, video_url = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [newTitle, newVideoUrl, id]
  );
  saveDatabase();
  
  return getReportById(id);
}

export function deleteReport(id: number): boolean {
  const db = getDatabase();
  const report = getReportById(id);
  
  if (!report) return false;
  
  db.run('DELETE FROM reports WHERE id = ?', [id]);
  saveDatabase();
  
  return true;
}

export function getAdminUserByUsername(username: string): AdminUser | null {
  const db = getDatabase();
  const result = db.exec('SELECT * FROM admin_users WHERE username = ?', [username]);
  
  if (result.length === 0 || result[0].values.length === 0) return null;
  
  const columns = result[0].columns;
  const row = result[0].values[0];
  
  const obj: Record<string, unknown> = {};
  columns.forEach((col, i) => {
    obj[col] = row[i];
  });
  
  return obj as unknown as AdminUser;
}