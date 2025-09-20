# PHẦN 2: Test với Postman - Session & Cookie

## 📋 Mô tả
Phần này hướng dẫn test API với Postman, tập trung vào Session và Cookie management.

## 🎯 Yêu cầu
- Xem video: "Using Postman to test Session and Cookie in Node JS"
- Test tất cả API endpoints với Postman
- Commit code lên GitHub

## 🚀 Cách test

### 1. Khởi động server
```bash
cd PHAN1-CRUD-Co-ban
npm install
npm start
```

### 2. Test với Postman

#### **Suppliers API Tests:**
```bash
# GET - Lấy danh sách nhà cung cấp
GET http://localhost:3001/suppliers

# POST - Tạo nhà cung cấp mới
POST http://localhost:3001/suppliers
Content-Type: application/x-www-form-urlencoded

name=Công ty ABC&address=123 Đường Lê Lợi&phone=028-1234-5678

# GET - Lấy chi tiết nhà cung cấp
GET http://localhost:3001/suppliers/{id}

# PUT - Cập nhật nhà cung cấp
PUT http://localhost:3001/suppliers/{id}
Content-Type: application/x-www-form-urlencoded

name=Công ty ABC Updated&address=456 Đường Nguyễn Huệ&phone=028-8765-4321

# DELETE - Xóa nhà cung cấp
DELETE http://localhost:3001/suppliers/{id}
```

#### **Products API Tests:**
```bash
# GET - Lấy danh sách sản phẩm
GET http://localhost:3001/products

# POST - Tạo sản phẩm mới
POST http://localhost:3001/products
Content-Type: application/x-www-form-urlencoded

name=Laptop Dell&price=15000000&quantity=50&supplierId={supplier_id}&category=Điện tử

# GET - Tìm kiếm sản phẩm
GET http://localhost:3001/products/search?q=laptop

# GET - Lấy chi tiết sản phẩm
GET http://localhost:3001/products/{id}

# PUT - Cập nhật sản phẩm
PUT http://localhost:3001/products/{id}
Content-Type: application/x-www-form-urlencoded

name=Laptop Dell Updated&price=16000000&quantity=60&supplierId={supplier_id}

# DELETE - Xóa sản phẩm
DELETE http://localhost:3001/products/{id}
```

#### **JSON API Tests:**
```bash
# GET - JSON danh sách nhà cung cấp
GET http://localhost:3001/api/suppliers

# GET - JSON danh sách sản phẩm
GET http://localhost:3001/api/products
```

## 🔧 Postman Collection

### Tạo Collection mới:
1. Mở Postman
2. Tạo Collection: "Supplier Product API"
3. Thêm các request theo danh sách trên
4. Test từng endpoint
5. Lưu responses để kiểm tra

### Test Cases:
- ✅ **GET requests** - Kiểm tra data trả về
- ✅ **POST requests** - Kiểm tra tạo mới thành công
- ✅ **PUT requests** - Kiểm tra cập nhật thành công
- ✅ **DELETE requests** - Kiểm tra xóa thành công
- ✅ **Error handling** - Test với dữ liệu không hợp lệ
- ✅ **Validation** - Test các trường bắt buộc

## 📊 Expected Results

### Success Responses:
```json
// GET /api/suppliers
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "name": "Công ty ABC",
      "address": "123 Đường Lê Lợi",
      "phone": "028-1234-5678",
      "createdAt": "2023-09-20T10:30:00.000Z",
      "updatedAt": "2023-09-20T10:30:00.000Z"
    }
  ]
}
```

### Error Responses:
```json
// Validation Error
{
  "message": "Validation error",
  "error": "VALIDATION_ERROR",
  "details": ["Tên nhà cung cấp phải có từ 2-100 ký tự"]
}
```

## 🎥 Video Reference
- **Title**: "Using Postman to test Session and Cookie in Node JS"
- **Channel**: Nam Media
- **URL**: https://www.youtube.com/@nammedia

## 📝 Checklist
- [ ] Xem video hướng dẫn
- [ ] Cài đặt Postman
- [ ] Tạo Postman Collection
- [ ] Test tất cả GET endpoints
- [ ] Test tất cả POST endpoints
- [ ] Test tất cả PUT endpoints
- [ ] Test tất cả DELETE endpoints
- [ ] Test error cases
- [ ] Lưu test results
- [ ] Commit code lên GitHub

## 🔗 Useful Links
- **Postman Download**: https://www.postman.com/downloads/
- **API Documentation**: http://localhost:3001/api-docs
- **Web Interface**: http://localhost:3001

