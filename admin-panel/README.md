# 🔥 Secure Admin Panel

Production-ready Admin Panel with JWT Authentication, MySQL Database, and Role-Based Access Control.

## 📁 Project Structure

```
admin-panel/
├── backend/
│   ├── config/
│   │   └── database.js         # MySQL connection
│   ├── controllers/
│   │   ├── authController.js   # Login & authentication
│   │   └── userController.js   # User management
│   ├── middleware/
│   │   └── auth.js              # JWT verification
│   ├── routes/
│   │   ├── authRoutes.js       # Auth endpoints
│   │   └── userRoutes.js       # User endpoints
│   ├── .env.example            # Environment template
│   ├── package.json
│   └── server.js               # Main server file
├── database/
│   ├── schema.sql              # Database schema
│   └── hashPassword.js         # Password hasher utility
└── frontend/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── login.js
    │   └── dashboard.js
    ├── login.html
    └── dashboard.html
```

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Setup MySQL Database

1. Open MySQL:
```bash
mysql -u root -p
```

2. Import schema:
```bash
source database/schema.sql
```

3. Create `.env` file in backend folder:
```bash
cp .env.example .env
```

4. Edit `.env` with your database credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=admin_panel_db
JWT_SECRET=your_super_secret_key_change_this
```

### 3. Generate Admin Password Hash

```bash
cd database
node hashPassword.js Admin@123
```

Copy the generated hash and update in `schema.sql` admin INSERT query.

### 4. Start Backend Server

```bash
cd backend
npm start
```

Server will run on `http://localhost:5000`

### 5. Open Frontend

Open `frontend/login.html` in browser or use Live Server.

## 🔐 Default Login Credentials

```
Username: admin
Password: Admin@123
```

**⚠️ IMPORTANT: Change these in production!**

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin profile (protected)

### User Management
- `GET /api/users` - Get all users (protected)
- `GET /api/users/stats` - Get dashboard statistics (protected)
- `POST /api/ users` - Create new user (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

## 🛡️ Security Features

✅ **Password Hashing:** bcrypt with 10 salt rounds  
✅ **JWT Authentication:** Secure token-based auth  
✅ **Role-Based Access Control:** Admin vs Sub-Admin  
✅ **SQL Injection Protection:** Parameterized queries  
✅ **Input Validation:** Server-side validation  
✅ **Token Expiration:** 24-hour token validity  
✅ **CORS Protection:** Configurable origins  

## 🎯 Features

- ✅ Secure admin login
- ✅ JWT token authentication
- ✅ Dashboard with statistics
- ✅ User management (CRUD)
- ✅ Role-based permissions
- ✅ Responsive design
- ✅ Dark theme UI
- ✅ Protected routes
- ✅ Error handling

## 🔧 Tech Stack

**Backend:**
- Node.js + Express.js
- MySQL2
- JWT (jsonwebtoken)
- bcrypt
- dotenv

**Frontend:**
- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API

## 📝 Notes

1. **Never commit `.env` file**
2. **Change JWT_SECRET in production**
3. **Use HTTPS in production**
4. **Implement rate limiting for login**
5. **Add email verification (optional)**
6. **Regular security audits**

## 🎨 Customization

- Update colors in `frontend/css/style.css`
- Modify API URL in JS files (default: localhost:5000)
- Add more user roles in database schema
- Extend dashboard with charts/graphs

## 🐛 Troubleshooting

**Database Connection Failed:**
- Check MySQL is running
- Verify credentials in `.env`
- Ensure database exists

**401 Unauthorized:**
- Token might be expired
- Logout and login again

**CORS Error:**
- Update CORS_ORIGIN in `.env`
- Check API URL in frontend JS

## 📄 License

MIT License - Free to use and modify

---

**Made with ❤️ for EthicalHackHub**
