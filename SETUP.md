# Setup Guide for User Management System

## Prerequisites

Before running this application, you need:
- Node.js (v14+) 
- npm
- MongoDB

## Step 1: Install Node Dependencies

```bash
cd backend
npm install
```

## Step 2: Setup MongoDB

You have TWO options:

### OPTION A: Use Local MongoDB (Recommended for Development)

#### On Windows:

1. **Download MongoDB Community Edition:**
   - Visit: https://www.mongodb.com/try/download/community
   - Choose your Windows version
   - Run the installer

2. **Start MongoDB:**
   ```bash
   # Open Command Prompt as Administrator
   net start MongoDB
   # or manually start mongod:
   mongod
   ```

3. **Verify MongoDB is running:**
   ```bash
   # Open another terminal
   mongosh
   # You should see: >
   ```

#### On Mac:
```bash
brew install mongodb-community
brew services start mongodb-community
```

#### On Linux:
```bash
# Ubuntu
sudo apt-get install mongodb
sudo systemctl start mongodb
```

---

### OPTION B: Use MongoDB Atlas (Cloud - Recommended for Production)

1. **Create MongoDB Atlas Account:**
   - Visit: https://www.mongodb.com/cloud/atlas
   - Sign up for free
   - Create a new cluster (free tier available)

2. **Get Your Connection String:**
   - Go to "Connect" → "Connect Your Application"
   - Copy the connection string
   - Replace `<password>` with your actual password

3. **Update .env file:**
   ```
   MONGO_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/user_management?retryWrites=true&w=majority
   ```

---

## Step 3: Configure Environment Variables

Edit `.env` file:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/user_management
AUTH_USER=admin
AUTH_PASS=admin123
```

---

## Step 4: Run the Application

### Backend:
```bash
cd backend
npm start        # Production mode
# OR
npm run dev      # Development mode (auto-reload)
```

You should see:
```
✓ MongoDB Connected Successfully
✓ Server running on port 5000
```

### Frontend:
```bash
cd frontend
# Option 1: Using Python
python -m http.server 8000

# Option 2: Using Node
npx http-server

# Option 3: Just open index.html in your browser
```

---

## Step 5: Test the API

### Using Basic Authentication:

1. **Create a user:**
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Basic YWRtaW46YWRtaW4xMjM=" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30
  }'
```

2. **Get all users:**
```bash
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Basic YWRtaW46YWRtaW4xMjM="
```

### Using GUI Tools:
- Postman: https://www.postman.com/
- Insomnia: https://insomnia.rest/
- Thunder Client (VS Code Extension)

---

## Common Issues & Solutions

### ❌ Error: "MongoDB Connection Error"
**Solution:** MongoDB is not running. See Step 2 above.

### ❌ Error: "Port 5000 already in use"
**Solution:** 
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process
taskkill /PID <PID> /F

# Or use a different port in .env
PORT=5001
```

### ❌ Error: "Cannot find module"
**Solution:** 
```bash
# Delete node_modules and reinstall
rm -r node_modules
npm install
```

### ❌ Credentials not working
**Default credentials:**
- Username: `admin`
- Password: `admin123`

To generate Basic Auth header:
```bash
# Use: Base64("admin:admin123") = YWRtaW46YWRtaW4xMjM=
```

---

## Project Structure

```
user-management-system/
├── backend/
│   ├── models/User.js
│   ├── routes/userRoutes.js
│   ├── middleware/auth.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

---

## Next Steps

- ✅ Complete user authentication with JWT
- ✅ Add input validation
- ✅ Add password hashing (bcryptjs)
- ✅ Create frontend form submission
- ✅ Deploy to production

---

Need help? Check the README.md or MongoDB documentation.
