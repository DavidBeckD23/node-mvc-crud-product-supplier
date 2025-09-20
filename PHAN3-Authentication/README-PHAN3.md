# PHẦN 3: Authentication System - Session & Cookie

## 📋 Mô tả
Phần này mở rộng hệ thống với authentication, session management và các tính năng nâng cao.

## 🎯 Yêu cầu cần thêm

### 3.1. User Authentication System
```javascript
// User Model
{
  username: String (required),
  password: String (hashed, required),
  email: String (required, unique),
  phone: String (required)
}
```

### 3.2. Authentication Features
- ✅ **Đăng ký** (Register)
- ✅ **Đăng nhập** (Login) 
- ✅ **Quên mật khẩu** (Forgot Password)
- ✅ **Đăng xuất** (Logout)
- ✅ **Session & Cookie** management

### 3.3. Advanced Homepage
- ✅ **Menu chọn sản phẩm theo nhà cung cấp**
- ✅ **Thanh tìm kiếm sản phẩm theo tên**
- ✅ **Dashboard** với thống kê

### 3.4. Protected Admin Area
- ✅ **Middleware authentication** cho CRUD operations
- ✅ **Chỉ user đã đăng nhập** mới có thể thao tác
- ✅ **Role-based access** (nếu cần)

## 🏗️ Cấu trúc cần bổ sung

```
PHAN3-Authentication/
├── models/
│   └── User.js                    # ← Cần tạo
├── controllers/
│   └── authController.js          # ← Cần tạo
├── routes/
│   └── auth.js                    # ← Cần tạo
├── middleware/
│   └── auth.js                    # ← Cần tạo
├── config/
│   └── session.js                 # ← Cần tạo
├── views/
│   ├── register.ejs               # ← Cần tạo
│   ├── login.ejs                  # ← Cần tạo
│   ├── forgot.ejs                 # ← Cần tạo
│   ├── dashboard.ejs              # ← Cần tạo
│   └── layout.ejs                 # ← Cần tạo
└── public/
    ├── css/
    └── js/
```

## 🔧 Các file cần tạo

### 1. User Model (`models/User.js`)
```javascript
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: 3,
        maxlength: 30
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    phone: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

### 2. Auth Controller (`controllers/authController.js`)
```javascript
const User = require('../models/User');
const { validationResult } = require('express-validator');

// Register
const register = async (req, res) => {
    // Implementation
};

// Login
const login = async (req, res) => {
    // Implementation
};

// Logout
const logout = (req, res) => {
    // Implementation
};

// Forgot Password
const forgotPassword = async (req, res) => {
    // Implementation
};

module.exports = {
    register,
    login,
    logout,
    forgotPassword
};
```

### 3. Auth Middleware (`middleware/auth.js`)
```javascript
const User = require('../models/User');

const requireAuth = async (req, res, next) => {
    if (!req.session.userId) {
        return res.redirect('/login');
    }
    
    try {
        const user = await User.findById(req.session.userId);
        if (!user) {
            req.session.destroy();
            return res.redirect('/login');
        }
        req.user = user;
        next();
    } catch (error) {
        res.redirect('/login');
    }
};

module.exports = { requireAuth };
```

### 4. Session Config (`config/session.js`)
```javascript
const session = require('express-session');
const MongoStore = require('connect-mongo');

const sessionConfig = session({
    secret: process.env.SESSION_SECRET || 'your-secret-key',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI
    }),
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
});

module.exports = sessionConfig;
```

## 🎨 Views cần tạo

### 1. Login Page (`views/login.ejs`)
- Form đăng nhập với username/email và password
- Link đến trang đăng ký và quên mật khẩu
- Flash messages cho lỗi

### 2. Register Page (`views/register.ejs`)
- Form đăng ký với username, email, password, phone
- Validation client-side và server-side
- Link đến trang đăng nhập

### 3. Dashboard (`views/dashboard.ejs`)
- Thống kê tổng quan
- Menu chọn sản phẩm theo nhà cung cấp
- Thanh tìm kiếm sản phẩm
- Quick actions

### 4. Forgot Password (`views/forgot.ejs`)
- Form nhập email để reset password
- Hướng dẫn gửi email reset

## 🔐 Protected Routes

### Cập nhật existing routes:
```javascript
// Trong supplierRoutes.js và productRoutes.js
const { requireAuth } = require('../middleware/auth');

// Bảo vệ tất cả CRUD operations
router.use(requireAuth);

// Hoặc bảo vệ từng route cụ thể
router.get('/', requireAuth, supplierController.getAllSuppliers);
router.post('/', requireAuth, supplierController.createSupplier);
// ... các routes khác
```

## 🚀 Implementation Steps

### Step 1: Cài đặt dependencies
```bash
npm install bcryptjs express-session connect-mongo
```

### Step 2: Tạo User model
- Tạo file `models/User.js`
- Cấu hình schema và methods

### Step 3: Tạo Auth system
- Tạo `controllers/authController.js`
- Tạo `routes/auth.js`
- Tạo `middleware/auth.js`

### Step 4: Cấu hình Session
- Tạo `config/session.js`
- Cập nhật `app.js` để sử dụng session

### Step 5: Tạo Views
- Tạo các trang login, register, dashboard
- Cập nhật layout để hiển thị user info

### Step 6: Bảo vệ Routes
- Thêm middleware auth vào CRUD routes
- Cập nhật navigation để hiển thị theo trạng thái đăng nhập

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  phone: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Sessions Collection (tự động tạo bởi connect-mongo)
```javascript
{
  _id: String,
  session: String,
  expires: Date
}
```

## 🎯 Testing Checklist

- [ ] User có thể đăng ký tài khoản mới
- [ ] User có thể đăng nhập với username/email
- [ ] User có thể đăng xuất
- [ ] Session được lưu trữ trong MongoDB
- [ ] CRUD operations yêu cầu đăng nhập
- [ ] Dashboard hiển thị thông tin user
- [ ] Menu chọn sản phẩm theo nhà cung cấp hoạt động
- [ ] Tìm kiếm sản phẩm hoạt động
- [ ] Responsive design trên mobile

## 🔗 Integration với PHẦN 1

1. Copy toàn bộ code từ PHẦN 1
2. Thêm authentication system
3. Bảo vệ các routes CRUD
4. Cập nhật UI để hiển thị theo trạng thái đăng nhập
5. Test toàn bộ hệ thống

## 📝 Notes

- Sử dụng bcryptjs để hash password
- Session lưu trong MongoDB
- Cookie có httpOnly và secure flags
- Validation đầy đủ cho tất cả forms
- Error handling và flash messages
- Responsive design với Bootstrap

