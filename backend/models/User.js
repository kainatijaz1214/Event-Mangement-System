// models/User.js
// This file contains functions to interact with the users table in the database

import pool from '../config/db.js';

export const createUser = async (name, email, hashedPassword, isadmin = false) => {
  const sql = 'INSERT INTO users (name, email, password, isadmin) VALUES (?, ?, ?, ?)';
  const [result] = await pool.execute(sql, [name, email, hashedPassword, isadmin]);
  return result;
};

export const findUserByEmail = async (email) => {
  const sql = 'SELECT * FROM users WHERE email = ?';
  const [rows] = await pool.execute(sql, [email]);
  return rows[0];
};

export const findUserById = async (id) => {
  const sql = 'SELECT id, name, email, isadmin, created_at FROM users WHERE id = ?';
  const [rows] = await pool.execute(sql, [id]);
  return rows[0];
};
