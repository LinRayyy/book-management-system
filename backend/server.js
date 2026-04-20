const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database initialization
const db = new sqlite3.Database('./books.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
    db.run(`CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      isbn TEXT NOT NULL UNIQUE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
  }
});

// Routes

// Get all books
app.get('/api/books', (req, res) => {
  db.all('SELECT * FROM books ORDER BY id DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Add a new book
app.post('/api/books', (req, res) => {
  const { title, author, isbn } = req.body;
  if (!title || !author || !isbn) {
    return res.status(400).json({ error: '书名、作者和ISBN是必填项' });
  }
  db.run(
    'INSERT INTO books (title, author, isbn) VALUES (?, ?, ?)',
    [title, author, isbn],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.status(201).json({ id: this.lastID, title, author, isbn });
      }
    }
  );
});

// Delete a book
app.delete('/api/books/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM books WHERE id = ?', id, function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (this.changes === 0) {
      res.status(404).json({ error: '图书未找到' });
    } else {
      res.json({ message: '图书删除成功' });
    }
  });
});

// Search books by title
app.get('/api/books/search', (req, res) => {
  const { q } = req.query;
  if (!q) {
    return res.status(400).json({ error: '搜索关键词是必需的' });
  }
  db.all(
    'SELECT * FROM books WHERE title LIKE ? ORDER BY id DESC',
    [`%${q}%`],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json(rows);
      }
    }
  );
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});