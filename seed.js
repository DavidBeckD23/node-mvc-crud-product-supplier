require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

// Database connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/supplier_product_db';

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Supplier.deleteMany({});
    await Product.deleteMany({});
    console.log('🗑️ Cleared existing data');

    // Create suppliers
    const suppliers = [
      {
        name: 'Công ty TNHH Thực phẩm ABC',
        address: '123 Đường Lê Lợi, Quận 1, TP.HCM',
        phone: '028-1234-5678'
      },
      {
        name: 'Nhà cung cấp Điện tử XYZ',
        address: '456 Đường Nguyễn Huệ, Quận 1, TP.HCM',
        phone: '028-8765-4321'
      },
      {
        name: 'Công ty Vật liệu xây dựng DEF',
        address: '789 Đường Cách Mạng Tháng 8, Quận 10, TP.HCM',
        phone: '028-2468-1357'
      },
      {
        name: 'Nhà cung cấp Thời trang GHI',
        address: '321 Đường Điện Biên Phủ, Quận Bình Thạnh, TP.HCM',
        phone: '028-9753-8642'
      },
      {
        name: 'Công ty Dược phẩm JKL',
        address: '654 Đường Võ Văn Tần, Quận 3, TP.HCM',
        phone: '028-1357-2468'
      }
    ];

    const createdSuppliers = await Supplier.insertMany(suppliers);
    console.log(`✅ Created ${createdSuppliers.length} suppliers`);

    // Create products
    const products = [
      {
        name: 'Laptop Dell Inspiron 15',
        price: 15000000,
        quantity: 50,
        supplierId: createdSuppliers[1]._id,
        description: 'Laptop Dell Inspiron 15 với CPU Intel Core i5, RAM 8GB, SSD 256GB',
        category: 'Điện tử'
      },
      {
        name: 'iPhone 14 Pro Max',
        price: 30000000,
        quantity: 25,
        supplierId: createdSuppliers[1]._id,
        description: 'iPhone 14 Pro Max 128GB màu Space Black',
        category: 'Điện tử'
      },
      {
        name: 'Bánh mì sandwich',
        price: 15000,
        quantity: 200,
        supplierId: createdSuppliers[0]._id,
        description: 'Bánh mì sandwich thịt nguội phô mai',
        category: 'Thực phẩm'
      },
      {
        name: 'Nước ngọt Coca Cola',
        price: 12000,
        quantity: 500,
        supplierId: createdSuppliers[0]._id,
        description: 'Nước ngọt Coca Cola chai 330ml',
        category: 'Thực phẩm'
      },
      {
        name: 'Xi măng PC40',
        price: 120000,
        quantity: 1000,
        supplierId: createdSuppliers[2]._id,
        description: 'Xi măng PC40 bao 50kg',
        category: 'Vật liệu xây dựng'
      },
      {
        name: 'Gạch ống 4 lỗ',
        price: 2500,
        quantity: 5000,
        supplierId: createdSuppliers[2]._id,
        description: 'Gạch ống 4 lỗ kích thước 10x10x20cm',
        category: 'Vật liệu xây dựng'
      },
      {
        name: 'Áo thun nam',
        price: 150000,
        quantity: 100,
        supplierId: createdSuppliers[3]._id,
        description: 'Áo thun nam cotton 100% size M',
        category: 'Thời trang'
      },
      {
        name: 'Quần jean nữ',
        price: 350000,
        quantity: 80,
        supplierId: createdSuppliers[3]._id,
        description: 'Quần jean nữ slim fit size 28',
        category: 'Thời trang'
      },
      {
        name: 'Paracetamol 500mg',
        price: 5000,
        quantity: 1000,
        supplierId: createdSuppliers[4]._id,
        description: 'Thuốc giảm đau hạ sốt Paracetamol 500mg',
        category: 'Dược phẩm'
      },
      {
        name: 'Vitamin C 1000mg',
        price: 25000,
        quantity: 200,
        supplierId: createdSuppliers[4]._id,
        description: 'Viên uống Vitamin C 1000mg tăng sức đề kháng',
        category: 'Dược phẩm'
      },
      {
        name: 'Samsung Galaxy S23',
        price: 25000000,
        quantity: 30,
        supplierId: createdSuppliers[1]._id,
        description: 'Samsung Galaxy S23 256GB màu Phantom Black',
        category: 'Điện tử'
      },
      {
        name: 'MacBook Air M2',
        price: 28000000,
        quantity: 20,
        supplierId: createdSuppliers[1]._id,
        description: 'MacBook Air M2 13 inch 256GB SSD',
        category: 'Điện tử'
      }
    ];

    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Created ${createdProducts.length} products`);

    // Display summary
    console.log('\n📊 Database seeded successfully!');
    console.log(`📦 Suppliers: ${createdSuppliers.length}`);
    console.log(`🛍️ Products: ${createdProducts.length}`);

    // Display some statistics
    const totalValue = createdProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0);
    console.log(`💰 Total inventory value: ${totalValue.toLocaleString('vi-VN')} VNĐ`);

    const categories = [...new Set(createdProducts.map(p => p.category))];
    console.log(`🏷️ Categories: ${categories.join(', ')}`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    // Close connection
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
    process.exit(0);
  }
}

// Run seed function
seedDatabase();