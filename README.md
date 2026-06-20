# User Management System

A full-stack web application for managing users with a Node.js/Express backend and vanilla JavaScript frontend.

## Project Structure

```
user-management-system/
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── userRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## Features

- User authentication with JWT
- Create, read, update, and delete (CRUD) operations for users
- Password hashing with bcryptjs
- MongoDB database integration
- Responsive frontend UI

## Requirements

- Node.js (v14+)
- MongoDB
- npm

## Installation

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/user-management
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### Frontend Setup

The frontend is a standalone HTML/CSS/JS application. Simply open `frontend/index.html` in your browser.

## Running the Application

### Start the Backend

```bash
cd backend
npm start        # Production mode
# OR
npm run dev      # Development mode with nodemon
```

The backend server will run on `http://localhost:5000`

### Start the Frontend

Open `frontend/index.html` in your web browser or use a local server:

```bash
cd frontend
python -m http.server 8000
# or
npx http-server
```

## API Endpoints

### Users
- `GET /api/users` - Get all users (requires authentication)
- `GET /api/users/:id` - Get user by ID (requires authentication)
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user (requires authentication)
- `DELETE /api/users/:id` - Delete user (requires authentication)

## Technologies Used

### Backend
- Express.js - Web framework
- MongoDB - Database
- Mongoose - ODM
- JWT - Authentication
- bcryptjs - Password hashing
- CORS - Cross-origin resource sharing

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

## License

This project is open source and available under the ISC license.
