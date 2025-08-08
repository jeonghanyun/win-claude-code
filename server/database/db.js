import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Simple in-memory database
const users = new Map();
let nextUserId = 1;

// Initialize database with schema
const initializeDatabase = async () => {
  try {
    console.log('Using in-memory database (SQLite disabled)');
    return true;
  } catch (error) {
    console.error('Error initializing database:', error.message);
    throw error;
  }
};

// User database operations
const userDb = {
  // Check if any users exist
  hasUsers: () => {
    try {
      return users.size > 0;
    } catch (err) {
      throw err;
    }
  },

  // Create a new user
  createUser: (username, passwordHash) => {
    try {
      const user = {
        id: nextUserId++,
        username,
        password_hash: passwordHash,
        created_at: new Date().toISOString(),
        last_login: null,
        is_active: 1
      };
      users.set(username, user);
      return { id: user.id, username };
    } catch (err) {
      throw err;
    }
  },

  // Get user by username
  getUserByUsername: (username) => {
    try {
      const user = users.get(username);
      return user && user.is_active ? user : null;
    } catch (err) {
      throw err;
    }
  },

  // Update last login time
  updateLastLogin: (userId) => {
    try {
      for (const user of users.values()) {
        if (user.id === userId) {
          user.last_login = new Date().toISOString();
          break;
        }
      }
    } catch (err) {
      throw err;
    }
  },

  // Get user by ID
  getUserById: (userId) => {
    try {
      for (const user of users.values()) {
        if (user.id === userId && user.is_active) {
          return {
            id: user.id,
            username: user.username,
            created_at: user.created_at,
            last_login: user.last_login
          };
        }
      }
      return null;
    } catch (err) {
      throw err;
    }
  }
};

export {
  initializeDatabase,
  userDb
};