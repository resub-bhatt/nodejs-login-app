# Simple Node.js Login App

A simple authentication application built with Node.js and Express.js that enables user registration and login functionality.

## Features

- **User Registration**: Create new user accounts with email and password
- **User Login**: Authenticate users with email and password
- **Session Management**: Secure session handling with cookies
- **Password Hashing**: Passwords are hashed using bcryptjs for security
- **JWT Support**: Optional JWT token generation for API authentication
- **Responsive UI**: Beautiful, responsive user interface built with CSS

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/resub-bhatt/nodejs-login-app.git
cd nodejs-login-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:
```
PORT=3000
JWT_SECRET=your_super_secret_key_change_this_in_production
SESSION_SECRET=your_session_secret_key_change_this_in_production
```

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
nodejs-login-app/
├── server.js           # Main server file with routes and logic
├── package.json        # Project dependencies and scripts
├── .env               # Environment variables (create this file)
├── README.md          # Project documentation
└── views/
    ├── index.ejs      # Home page
    ├── register.ejs   # Registration page
    ├── login.ejs      # Login page
    ├── dashboard.ejs  # User dashboard (after login)
    └── 404.ejs        # 404 error page
```

## Usage

1. **Home Page**: Visit `http://localhost:3000` to see the home page
2. **Register**: Click "Register" to create a new account
3. **Login**: Enter your credentials to log in
4. **Dashboard**: After successful login, you'll be redirected to your dashboard
5. **Logout**: Click the logout button to end your session

## Test Credentials

After running the app, you can create test accounts through the registration page.

Example registration:
- Email: `test@example.com`
- Password: `password123`
- Confirm Password: `password123`

## Security Notes

⚠️ **Important**: This is a basic authentication app for learning purposes. For production use:

1. Replace the in-memory user database with a real database (MongoDB, PostgreSQL, etc.)
2. Use strong, unique values for `JWT_SECRET` and `SESSION_SECRET` in production
3. Enable HTTPS in production (`secure: true` in session cookie)
4. Add rate limiting to prevent brute force attacks
5. Implement email verification for new accounts
6. Add password reset functionality
7. Use environment-specific configurations
8. Add input validation and sanitization

## Dependencies

- **express**: Web framework for Node.js
- **bcryptjs**: Password hashing library
- **jsonwebtoken**: JWT creation and verification
- **express-session**: Session management middleware
- **dotenv**: Environment variable management
- **ejs**: Templating engine for views
- **nodemon**: (dev) Auto-reload during development

## Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/` | GET | Home page |
| `/register` | GET | Registration page |
| `/login` | GET | Login page |
| `/auth/register` | POST | Handle user registration |
| `/auth/login` | POST | Handle user login |
| `/dashboard` | GET | User dashboard (protected) |
| `/logout` | GET | User logout |

## License

ISC

---

**Note**: This is a learning project. Always follow security best practices when building production applications.
