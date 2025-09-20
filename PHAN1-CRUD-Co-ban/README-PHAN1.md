# PHẦN 1: CRUD Cơ bản - Supplier & Product Management

## 📋 Mô tả
Phần này bao gồm hệ thống CRUD cơ bản cho quản lý nhà cung cấp và sản phẩm theo kiến trúc MVC.

## ✅ Tính năng đã hoàn thành
- **Models**: Supplier.js, Product.js với Mongoose
- **Controllers**: supplierController.js, productController.js
- **Routes**: RESTful API cho supplier và product
- **Views**: EJS templates với Bootstrap 5
- **CRUD đầy đủ**: Create, Read, Update, Delete
- **Validation**: Express Validator
- **Database**: MongoDB với Mongoose ODM

## 🚀 Cách chạy
```bash
# Cài đặt dependencies
npm install

# Chạy server
npm start

# Truy cập ứng dụng
http://localhost:3001
```

## 📊 API Endpoints

### Suppliers
- `GET /suppliers` - Danh sách nhà cung cấp
- `GET /suppliers/new` - Form thêm nhà cung cấp
- `POST /suppliers` - Tạo nhà cung cấp mới
- `GET /suppliers/:id` - Chi tiết nhà cung cấp
- `GET /suppliers/:id/edit` - Form sửa nhà cung cấp
- `PUT /suppliers/:id` - Cập nhật nhà cung cấp
- `DELETE /suppliers/:id` - Xóa nhà cung cấp

### Products
- `GET /products` - Danh sách sản phẩm
- `GET /products/new` - Form thêm sản phẩm
- `POST /products` - Tạo sản phẩm mới
- `GET /products/search` - Tìm kiếm sản phẩm
- `GET /products/:id` - Chi tiết sản phẩm
- `GET /products/:id/edit` - Form sửa sản phẩm
- `PUT /products/:id` - Cập nhật sản phẩm
- `DELETE /products/:id` - Xóa sản phẩm

### JSON API
- `GET /api/suppliers` - JSON danh sách nhà cung cấp
- `GET /api/products` - JSON danh sách sản phẩm

## 🗂️ Cấu trúc dự án
```
PHAN1-CRUD-Co-ban/
├── models/
│   ├── Supplier.js
│   └── Product.js
├── controllers/
│   ├── supplierController.js
│   └── productController.js
├── routes/
│   ├── supplierRoutes.js
│   └── productRoutes.js
├── views/
│   ├── suppliers/
│   ├── products/
│   └── partials/
├── public/
│   ├── css/
│   └── js/
├── app.js
├── seed.js
└── package.json
```

## 📝 Ghi chú
- Phần này chưa có authentication
- Tất cả chức năng CRUD đều public
- Phù hợp để học MVC pattern cơ bản

