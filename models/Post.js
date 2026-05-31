import { getPool } from '../config/db.js';

export const findAll = async () => {
  const pool = getPool();
  const [rows] = await pool.execute(
    'SELECT * FROM posts ORDER BY createdAt DESC'
  );
  return rows;
};

export const findById = async (id) => {
  const pool = getPool();
  const [rows] = await pool.execute('SELECT * FROM posts WHERE id = ?', [id]);
  return rows[0] || null;
};

export const create = async ({ title, content, author }) => {
  const pool = getPool();
  const [result] = await pool.execute(
    'INSERT INTO posts (title, content, author) VALUES (?, ?, ?)',
    [title, content, author || 'Anonymous']
  );
  return findById(result.insertId);
};

export const update = async (id, { title, content, author }) => {
  const pool = getPool();
  const [result] = await pool.execute(
    'UPDATE posts SET title = ?, content = ?, author = ? WHERE id = ?',
    [title, content, author, id]
  );
  if (result.affectedRows === 0) return null;
  return findById(id);
};

export const remove = async (id) => {
  const pool = getPool();
  const [result] = await pool.execute('DELETE FROM posts WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
