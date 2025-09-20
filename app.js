require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

// Import routes
const supplierRoutes = require('./routes/supplierRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();

// Swagger configuration
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Supplier Product Management API',
            version: '1.0.0',
            description: 'API documentation for Supplier and Product Management System',
            contact: {
                name: 'MR. HUYNH NAM',
                url: 'https://www.youtube.com/@nammedia'
            }
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 3001}`,
                description: 'Development server'
            }
        ]
    },
    apis: ['./routes/*.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Database connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/supplier_product_db';
mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Body parsing middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Method override for PUT and DELETE
app.use(methodOverride('_method'));

// Flash messages middleware (simple implementation)
app.use((req, res, next) => {
    res.locals.success = req.session?.success || '';
    res.locals.error = req.session?.error || '';
    delete req.session?.success;
    delete req.session?.error;
    next();
});

// Swagger documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/suppliers', supplierRoutes);
app.use('/products', productRoutes);

// Home route
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Trang chủ - Quản lý nhà cung cấp và sản phẩm'
    });
});

// API routes for testing
app.get('/api/suppliers', async (req, res) => {
    try {
        const Supplier = require('./models/Supplier');
        const suppliers = await Supplier.find({}).populate('productsCount');
        res.json({
            success: true,
            data: suppliers
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching suppliers',
            error: error.message
        });
    }
});

app.get('/api/products', async (req, res) => {
    try {
        const Product = require('./models/Product');
        const products = await Product.find({}).populate('supplierId', 'name');
        res.json({
            success: true,
            data: products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching products',
            error: error.message
        });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('error', {
        title: '404 - Không tìm thấy trang',
        message: 'Trang bạn tìm kiếm không tồn tại'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).render('error', {
        title: 'Lỗi server',
        message: 'Có lỗi xảy ra trên server'
    });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📚 API Documentation: http://localhost:${PORT}/api-docs`);
});