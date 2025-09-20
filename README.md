# Node.js MVC CRUD - Supplier & Product Management

Hệ thống quản lý nhà cung cấp và sản phẩm được xây dựng với Node.js, Express, MongoDB và Bootstrap theo kiến trúc MVC.

## 📋 Yêu cầu hệ thống

- Node.js (v14 trở lên)
- MongoDB (local hoặc MongoDB Atlas)
- npm hoặc yarn

## 🚀 Cài đặt và chạy

### 1. Clone repository
```bash
git clone <repository-url>
cd node-mvc-crud-product-supplier
```

### 2. Cài đặt dependencies
```bash
npm install
```

### 3. Cấu hình môi trường
Tạo file `.env` trong thư mục gốc:
```env
PORT=3001
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/supplier_product_db
APP_NAME=Supplier Product Management
APP_VERSION=1.0.0
```

### 4. Chạy ứng dụng
```bash
# Development mode
npm run dev

# Production mode
npm start

# Seed data (tùy chọn)
npm run seed
```

### 5. Truy cập ứng dụng
- **Web Interface**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api-docs

## 🏗️ Kiến trúc dự án

```
node-mvc-crud-product-supplier/
├── models/                 # Mongoose models
│   ├── Supplier.js        # Model nhà cung cấp
│   └── Product.js         # Model sản phẩm
├── controllers/           # Controllers (business logic)
│   ├── supplierController.js
│   └── productController.js
├── routes/               # API routes
│   ├── supplierRoutes.js
│   └── productRoutes.js
├── views/                # EJS templates
│   ├── partials/         # Reusable components
│   ├── suppliers/        # Supplier views
│   ├── products/         # Product views
│   ├── index.ejs         # Homepage
│   └── error.ejs         # Error page
├── public/               # Static files
│   ├── css/
│   └── js/
├── app.js               # Main application file
├── seed.js              # Database seeding
└── package.json
```

## 🎯 Tính năng chính

### Quản lý nhà cung cấp
- ✅ Thêm, sửa, xóa nhà cung cấp
- ✅ Xem danh sách nhà cung cấp
- ✅ Xem chi tiết nhà cung cấp
- ✅ Validation dữ liệu đầu vào
- ✅ Kiểm tra ràng buộc khi xóa

### Quản lý sản phẩm
- ✅ Thêm, sửa, xóa sản phẩm
- ✅ Xem danh sách sản phẩm với phân trang
- ✅ Xem chi tiết sản phẩm
- ✅ Tìm kiếm sản phẩm theo nhiều tiêu chí
- ✅ Liên kết với nhà cung cấp
- ✅ Validation dữ liệu đầu vào

### Giao diện người dùng
- ✅ Responsive design với Bootstrap 5
- ✅ Giao diện thân thiện, dễ sử dụng
- ✅ Font Awesome icons
- ✅ Flash messages cho feedback
- ✅ Form validation real-time

### API & Documentation
- ✅ RESTful API endpoints
- ✅ Swagger documentation
- ✅ JSON responses
- ✅ Error handling

## 📊 Mô hình dữ liệu

### Supplier (Nhà cung cấp)
```javascript
{
  name: String (required, 2-100 chars),
  address: String (required, 5-200 chars),
  phone: String (required, 10-15 chars, format validation),
  createdAt: Date,
  updatedAt: Date
}
```

### Product (Sản phẩm)
```javascript
{
  name: String (required, 2-100 chars),
  price: Number (required, min: 0),
  quantity: Number (required, min: 0),
  supplierId: ObjectId (ref: Supplier),
  description: String (optional, max: 500 chars),
  category: String (optional, max: 50 chars),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔗 API Endpoints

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

### API JSON
- `GET /api/suppliers` - JSON danh sách nhà cung cấp
- `GET /api/products` - JSON danh sách sản phẩm

## 🛠️ Công nghệ sử dụng

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **EJS** - Template engine
- **Express Validator** - Input validation
- **Method Override** - HTTP method support

### Frontend
- **Bootstrap 5** - CSS framework
- **Font Awesome** - Icons
- **Custom CSS** - Styling
- **JavaScript** - Client-side logic

### Tools & Documentation
- **Swagger** - API documentation
- **Nodemon** - Development server
- **Dotenv** - Environment variables

## 📝 Hướng dẫn sử dụng

### 1. Thêm nhà cung cấp
1. Truy cập http://localhost:3001/suppliers
2. Click "Thêm nhà cung cấp mới"
3. Điền thông tin: Tên, Địa chỉ, Số điện thoại
4. Click "Lưu nhà cung cấp"

### 2. Thêm sản phẩm
1. Truy cập http://localhost:3001/products
2. Click "Thêm sản phẩm mới"
3. Điền thông tin: Tên, Giá, Số lượng, Nhà cung cấp
4. Click "Lưu sản phẩm"

### 3. Tìm kiếm sản phẩm
1. Truy cập http://localhost:3001/products/search
2. Nhập từ khóa tìm kiếm
3. Chọn danh mục (tùy chọn)
4. Đặt khoảng giá (tùy chọn)
5. Click "Tìm kiếm"

## 🧪 Testing

### Seed data
```bash
npm run seed
```
Tạo dữ liệu mẫu với 5 nhà cung cấp và 12 sản phẩm.

### API Testing
Sử dụng Postman hoặc curl để test API:
```bash
# Get all suppliers
curl http://localhost:3001/api/suppliers

# Get all products
curl http://localhost:3001/api/products
```

## 📚 Tài liệu API

Truy cập http://localhost:3001/api-docs để xem tài liệu API đầy đủ với Swagger UI.

## 🤝 Đóng góp

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📄 License

Distributed under the ISC License. See `LICENSE` for more information.

## 👨‍💻 Author

**MR. HUYNH NAM**
- YouTube: https://www.youtube.com/@nammedia

## 🙏 Acknowledgments

- Express.js team
- MongoDB team
- Bootstrap team
- Font Awesome team
- Swagger team