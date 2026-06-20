const express = require('express');
const session = require('express-session');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24
  }
}));

// In-memory user database
const users = [];

// Routes
app.get('/', (req, res) => {
  res.render('index');
});

app.get('/register', (req, res) => {
  res.render('register');
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.post('/auth/register', async (req, res) => {
  try {
    const { email, password, passwordConfirm } = req.body;

    if (!email || !password || !passwordConfirm) {
      return res.status(400).render('register', {
        message: 'Please provide email and password'
      });
    }

    if (password !== passwordConfirm) {
      return res.status(400).render('register', {
        message: 'Passwords do not match'
      });
    }

    const userExists = users.find(user => user.email === email);
    if (userExists) {
      return res.status(400).render('register', {
        message: 'Email already in use'
      });
    }

    const hashedPassword = await bcryptjs.hash(password, 8);

    users.push({
      id: users.length + 1,
      email: email,
      password: hashedPassword
    });

    console.log('User registered:', email);
    return res.status(201).render('register', {
      message: 'User registered successfully'
    });
  } catch (error) {
    console.log(error);
    res.status(500).render('register', {
      message: 'An error occurred during registration'
    });
  }
});

app.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).render('login', {
        message: 'Please provide email and password'
      });
    }

    const user = users.find(user => user.email === email);
    if (!user) {
      return res.status(401).render('login', {
        message: 'Email or password is incorrect'
      });
    }

    const isPasswordCorrect = await bcryptjs.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).render('login', {
        message: 'Email or password is incorrect'
      });
    }

    req.session.userId = user.id;
    req.session.userEmail = user.email;

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    console.log('User logged in:', email);
    return res.status(200).redirect('/dashboard');
  } catch (error) {
    console.log(error);
    res.status(500).render('login', {
      message: 'An error occurred during login'
    });
  }
});

app.get('/dashboard', (req, res) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  res.render('dashboard', {
    user: req.session.userEmail
  });
});

app.get('/logout', (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.redirect('/dashboard');
    }
    console.log('User logged out');
    res.redirect('/');
  });
});

app.use((req, res) => {
  res.status(404).render('404');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
