const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
// const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');



const app = express();
const PORT = process.env.PORT || 4000 ;

app.use(bodyParser.json());
app.use(cors());

// MySQL connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'admin',
  password: 'admin',
  database: 'partnersportal'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database');
});




//Get User List //
app.get('/api/login', (req, res) => {
    const query = 'SELECT * FROM useraccounts';
    connection.query(query, (err, results) => {
      if (err) {
        console.error('Error executing MySQL query:', err);
        res.status(500).json({ error: 'Internal Server Error' });
        return;
      }
      res.json(results);
    });
  });

  // Generate JWT token
function generateToken(username) {
  return jwt.sign({ username}, 'secretKey', { expiresIn: '1h' });
}

// Verify JWT token
function verifyToken(token) {
  try {
      const decoded = jwt.verify(token, 'secretKey');
      return decoded.user;
  } catch (error) {
      return null;
  }
}

//Login Authentication //
  app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
  
    // Check if username and password are provided
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
  
    // Query to check if username and password match
    const query = 'SELECT * FROM useraccounts WHERE username = ? AND password = ?';
    connection.query(query, [username, password], (error, results) => {
      if (error) {
        console.error('Error querying database: ' + error.stack);
        return res.status(500).json({ error: 'Internal server error' });
      }
  
      // Check if any rows were returned
      if (results.length === 0) {
        return res.status(401).json({ error: 'Invalid username or password' });
      }
  
      // User authenticated successfully
    //   res.status(200).json({ message: 'Login successful' });
    // });

    const user = results[0];
    //   const token = jwt.sign({ userId: user.id }, 'secretKey', { expiresIn: '1h' });
    //   res.status(200).json({ message: 'Login successful', token });
      const token = generateToken(username);
        res.status(200).json({username, token });
    });
  });


// Example protected route
app.get('/api/protected', (req, res) => {
    const token = req.headers.authorization;
    // Check if token is provided
    if (!token) {
        return res.status(401).json({ error: 'Unauthorized: Token not provided',token });
    }

    // Verify token
    const username = verifyToken(token);
    if (!username) {
        return res.status(401).json({ error: 'Unauthorized: Invalid token',token });
    }

    // Authorized, perform action
    res.status(200).json({ message: 'Protected route accessed', username,token });
});

  

  app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
  });
