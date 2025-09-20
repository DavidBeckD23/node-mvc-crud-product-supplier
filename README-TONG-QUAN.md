# 📚 TỔNG QUAN DỰ ÁN - SUPPLIER & PRODUCT MANAGEMENT

## 🎯 Mô tả dự án
Hệ thống quản lý nhà cung cấp và sản phẩm được chia thành 3 phần theo yêu cầu của MR. HUYNH NAM.

## 📁 Cấu trúc dự án

```
LESSION6/
├── PHAN1-CRUD-Co-ban/          # ✅ HOÀN THÀNH
│   ├── models/                  # Mongoose models
│   ├── controllers/             # Business logic
│   ├── routes/                  # API routes
│   ├── views/                   # EJS templates
│   ├── public/                  # Static files
│   ├── app.js                   # Main application
│   ├── seed.js                  # Database seeding
│   └── README-PHAN1.md         # Hướng dẫn Phần 1
│
├── PHAN2-Postman-Test/          # 🔄 ĐANG LÀM
│   └── README-PHAN2.md         # Hướng dẫn test Postman
│
├── PHAN3-Authentication/        # ⏳ CHƯA LÀM
│   └── README-PHAN3.md         # Hướng dẫn Authentication
│
└── README-TONG-QUAN.md         # File này
```

---

## 📋 PHẦN 1: CRUD Cơ bản ✅

### **Trạng thái**: HOÀN THÀNH 100%
### **Tính năng**:
- ✅ CRUD đầy đủ cho Supplier & Product
- ✅ MVC Architecture với Express.js
- ✅ MongoDB + Mongoose ODM
- ✅ EJS Templates + Bootstrap 5
- ✅ Validation với Express Validator
- ✅ Swagger API Documentation
- ✅ Seed data với 5 suppliers & 12 products

### **Cách chạy**:
```bash
cd PHAN1-CRUD-Co-ban
npm install
npm start
# Truy cập: http://localhost:3001
```

### **API Endpoints**:
- **Suppliers**: GET, POST, PUT, DELETE `/suppliers`
- **Products**: GET, POST, PUT, DELETE `/products`
- **Search**: GET `/products/search`
- **JSON API**: GET `/api/suppliers`, `/api/products`

---

## 🔧 PHẦN 2: Test với Postman 🔄

### **Trạng thái**: ĐANG LÀM
### **Yêu cầu**:
- [ ] Xem video: "Using Postman to test Session and Cookie in Node JS"
- [ ] Test tất cả API endpoints với Postman
- [ ] Tạo Postman Collection
- [ ] Test Session & Cookie management
- [ ] Commit code lên GitHub

### **Cách làm**:
1. Khởi động server từ PHẦN 1
2. Mở Postman
3. Tạo Collection mới
4. Test từng endpoint theo hướng dẫn
5. Lưu test results

### **Test Cases**:
- ✅ GET requests (lấy dữ liệu)
- ✅ POST requests (tạo mới)
- ✅ PUT requests (cập nhật)
- ✅ DELETE requests (xóa)
- ✅ Error handling
- ✅ Validation testing

---

## 🔐 PHẦN 3: Authentication System ⏳

### **Trạng thái**: CHƯA LÀM
### **Tính năng cần thêm**:

#### **3.1. User Management**:
- [ ] User Model (username, email, password, phone)
- [ ] Password hashing với bcryptjs
- [ ] Email validation

#### **3.2. Authentication Features**:
- [ ] Đăng ký (Register)
- [ ] Đăng nhập (Login)
- [ ] Quên mật khẩu (Forgot Password)
- [ ] Đăng xuất (Logout)
- [ ] Session & Cookie management

#### **3.3. Advanced Homepage**:
- [ ] Menu chọn sản phẩm theo nhà cung cấp
- [ ] Thanh tìm kiếm sản phẩm theo tên
- [ ] Dashboard với thống kê

#### **3.4. Protected Admin Area**:
- [ ] Middleware authentication
- [ ] Bảo vệ CRUD operations
- [ ] Chỉ user đã đăng nhập mới có thể thao tác

### **Cách làm**:
1. Copy code từ PHẦN 1
2. Thêm User model và authentication
3. Tạo login/register pages
4. Bảo vệ các routes CRUD
5. Cập nhật UI theo trạng thái đăng nhập

---

## 🚀 Hướng dẫn sử dụng

### **Bước 1: Chạy PHẦN 1**
```bash
cd PHAN1-CRUD-Co-ban
npm install
npm run seed    # Tạo dữ liệu mẫu
npm start       # Chạy server
```

### **Bước 2: Test với Postman (PHẦN 2)**
1. Mở Postman
2. Import collection từ PHAN2-Postman-Test
3. Test tất cả endpoints
4. Kiểm tra Session & Cookie

### **Bước 3: Phát triển Authentication (PHẦN 3)**
1. Copy PHẦN 1 vào PHẦN 3
2. Thêm User model
3. Tạo authentication system
4. Bảo vệ routes
5. Test toàn bộ hệ thống

---

## 📊 Tiến độ dự án

| Phần | Trạng thái | Tiến độ | Ghi chú |
|------|------------|---------|---------|
| **PHẦN 1** | ✅ Hoàn thành | 100% | CRUD cơ bản |
| **PHẦN 2** | 🔄 Đang làm | 50% | Test Postman |
| **PHẦN 3** | ⏳ Chưa làm | 0% | Authentication |

---

## 🛠️ Công nghệ sử dụng

### **Backend**:
- Node.js + Express.js
- MongoDB + Mongoose
- Express Validator
- Express Session
- Bcryptjs (PHẦN 3)

### **Frontend**:
- EJS Templates
- Bootstrap 5
- Font Awesome
- Custom CSS/JS

### **Tools**:
- Postman (testing)
- Swagger (API docs)
- Nodemon (development)

---

## 📝 Ghi chú quan trọng

1. **PHẦN 1** đã hoàn thành và sẵn sàng sử dụng
2. **PHẦN 2** cần test với Postman theo video hướng dẫn
3. **PHẦN 3** cần phát triển thêm authentication system
4. Mỗi phần có README riêng với hướng dẫn chi tiết
5. Code được tổ chức theo kiến trúc MVC chuẩn

---

## 👨‍💻 Author

**MR. HUYNH NAM**
- YouTube: https://www.youtube.com/@nammedia
- Project: Node.js MVC CRUD - Supplier & Product Management

---

## 🔗 Links hữu ích

- **PHẦN 1**: [README-PHAN1.md](./PHAN1-CRUD-Co-ban/README-PHAN1.md)
- **PHẦN 2**: [README-PHAN2.md](./PHAN2-Postman-Test/README-PHAN2.md)
- **PHẦN 3**: [README-PHAN3.md](./PHAN3-Authentication/README-PHAN3.md)
- **API Docs**: http://localhost:3001/api-docs
- **Web App**: http://localhost:3001

