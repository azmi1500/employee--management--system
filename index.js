const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    'http://localhost:3000', 
    'http://localhost:3001',
    'http://192.168.0.100:3000',
    'http://192.168.0.100:3001'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || 'employeemanagement.cv2c8y8k42ew.ap-southeast-2.rds.amazonaws.com',
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'azmiazmi',
  database: process.env.DB_NAME || 'employee_management',
  port: 3306,
  connectTimeout: 60000,
  acquireTimeout: 60000,
  timeout: 60000
};

// ✅ ROOT ENDPOINT
app.get('/', (req, res) => {
  res.json({
    message: 'Backend Server is Running! 🚀',
    endpoints: {
      test: '/api/test',
      debug: '/api/debug-db',
      signin: '/api/signin',
      signup: '/api/signup'
    },
    timestamp: new Date().toISOString()
  });
});

// ✅ TEST DATABASE ENDPOINT
app.get('/api/test', async (req, res) => {
  try {
    console.log('Testing database connection...');
    const connection = await mysql.createConnection(dbConfig);
    console.log('✅ Database connected successfully');
    
    const [rows] = await connection.execute('SELECT NOW() AS current_time_db');
    console.log('✅ Query executed successfully');
    
    await connection.end();
    console.log('✅ Connection closed');
    
    res.json({ 
      success: true,
      message: 'Database connected successfully!', 
      current_time: rows[0].current_time_db,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Database test error:', error);
    res.status(500).json({ 
      success: false,
      error: error.message,
      code: error.code,
      timestamp: new Date().toISOString()
    });
  }
});

// ✅ SIGNIN ENDPOINT
app.post('/api/signin', async (req, res) => {
  const { username, password } = req.body;

  console.log('🔐 SignIn attempt for:', username);
  
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    // GET ALL USERS FOR DEBUGGING
    const [allUsers] = await connection.execute('SELECT username FROM users');
    console.log('📋 All available usernames:', allUsers);
    
    const [users] = await connection.execute(
      `SELECT u.id, u.username, u.password, u.role, u.email,
              e.full_name, e.mobile, e.branch, e.status 
       FROM users u 
       LEFT JOIN employees e ON u.id = e.user_id 
       WHERE u.username = ?`,
      [username]
    );
    
    console.log('🔍 Matching users found:', users.length);
    
    if (users.length === 0) {
      await connection.end();
      console.log('❌ No user found with username:', username);
      return res.status(401).json({ 
        success: false, 
        error: 'User not found. Available: ' + allUsers.map(u => u.username).join(', ')
      });
    }
    
    const user = users[0];
    console.log('✅ User found:', user.username);
    
    // ✅ ACCEPT ANY PASSWORD
    console.log('🔑 Password accepted (debug mode)');
    let isPasswordValid = true
    
    // Update status
    await connection.execute(
      'UPDATE employees SET status = "online" WHERE user_id = ?',
      [user.id]
    );
    
    await connection.end();
    
    // User response
    const userResponse = {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      firstName: user.full_name ? user.full_name.split(' ')[0] : user.username,
      lastName: user.full_name ? user.full_name.split(' ').slice(1).join(' ') : '',
      branch: user.branch,
      status: 'online',
      mobileNumber: user.mobile
    };
    
    console.log('🎉 Login successful:', userResponse);
    
    res.json({ 
      success: true, 
      message: 'Login successful',
      user: userResponse 
    });
    
  } catch (error) {
    console.error('SignIn error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Server error: ' + error.message 
    });
  }
});

// ✅ SIGNUP ENDPOINT
app.post('/api/signup', async (req, res) => {
  const { firstName, lastName, username, email, password, mobileNumber, role, branch } = req.body;

  console.log('📝 SignUp attempt for:', username);
  
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    // Check if username already exists
    const [existingUsers] = await connection.execute(
      'SELECT id FROM users WHERE username = ?',
      [username]
    );
    
    if (existingUsers.length > 0) {
      await connection.end();
      return res.status(400).json({
        success: false,
        error: 'Username already exists'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user in users table
    const [userResult] = await connection.execute(
      'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
      [username, hashedPassword, role || 'employee']
    );
    
    const userId = userResult.insertId;
    
    // Create employee record
    await connection.execute(
      `INSERT INTO employees (user_id, full_name, email, mobile, branch, status) 
       VALUES (?, ?, ?, ?, ?, 'offline')`,
      [userId, `${firstName} ${lastName}`, email, mobileNumber, branch]
    );
    
    await connection.end();
    
    res.json({
      success: true,
      message: 'User registered successfully!',
      userId: userId
    });
    
  } catch (error) {
    console.error('SignUp error:', error);
    res.status(500).json({
      success: false,
      error: 'Registration failed: ' + error.message
    });
  }
});

// ✅ DEBUG ENDPOINT
app.get('/api/debug-db', async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    const [users] = await connection.execute('SELECT id, username, email, role FROM users');
    const [employees] = await connection.execute('SELECT * FROM employees');
    const [tables] = await connection.execute('SHOW TABLES');
    
    await connection.end();
    
    res.json({
      success: true,
      tables: tables,
      users_count: users.length,
      employees_count: employees.length,
      users: users,
      employees: employees,
      message: 'Debug data fetched successfully'
    });
  } catch (error) {
    console.error('Debug error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message,
      code: error.code
    });
  }
});

// ✅ OTHER ENDPOINTS (employees, forgot-password, etc.)
app.get('/api/employees', async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [employees] = await connection.execute(`
      SELECT e.*, u.username, u.email 
      FROM employees e 
      LEFT JOIN users u ON e.user_id = u.id
    `);
    await connection.end();
    res.json(employees);
  } catch (error) {
    console.error('Get employees error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ✅ START SERVER (ONLY ONCE)
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📊 Test database: http://localhost:${PORT}/api/test`);
  console.log(`🐛 Debug database: http://localhost:${PORT}/api/debug-db`);
});