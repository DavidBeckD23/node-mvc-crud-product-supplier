const Product = require('../models/Product');
const Supplier = require('../models/Supplier');
const { validationResult } = require('express-validator');

// GET /products - Hiển thị danh sách sản phẩm
const getAllProducts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const products = await Product.find({})
            .populate('supplierId', 'name')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const totalProducts = await Product.countDocuments();
        const totalPages = Math.ceil(totalProducts / limit);

        res.render('products/index', {
            title: 'Danh sách sản phẩm',
            products: products,
            currentPage: page,
            totalPages: totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1,
            nextPage: page + 1,
            prevPage: page - 1
        });
    } catch (error) {
        console.error('Error getting products:', error);
        res.status(500).render('error', {
            title: 'Lỗi',
            message: 'Không thể tải danh sách sản phẩm'
        });
    }
};

// GET /products/new - Hiển thị form tạo sản phẩm mới
const getNewProduct = async (req, res) => {
    try {
        const suppliers = await Supplier.find({}).sort({ name: 1 });
        res.render('products/new', {
            title: 'Thêm sản phẩm mới',
            product: {},
            suppliers: suppliers
        });
    } catch (error) {
        console.error('Error getting suppliers for new product:', error);
        req.flash('error', 'Không thể tải danh sách nhà cung cấp');
        res.redirect('/products');
    }
};

// POST /products - Tạo sản phẩm mới
const createProduct = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const suppliers = await Supplier.find({}).sort({ name: 1 });
            return res.render('products/new', {
                title: 'Thêm sản phẩm mới',
                product: req.body,
                suppliers: suppliers,
                errors: errors.array()
            });
        }

        const { name, price, quantity, supplierId, description, category } = req.body;
        const product = new Product({
            name,
            price: parseFloat(price),
            quantity: parseInt(quantity),
            supplierId,
            description,
            category
        });

        await product.save();

        req.flash('success', 'Tạo sản phẩm thành công!');
        res.redirect('/products');
    } catch (error) {
        console.error('Error creating product:', error);
        req.flash('error', 'Không thể tạo sản phẩm');
        const suppliers = await Supplier.find({}).sort({ name: 1 });
        res.render('products/new', {
            title: 'Thêm sản phẩm mới',
            product: req.body,
            suppliers: suppliers,
            errors: [{ msg: 'Có lỗi xảy ra khi tạo sản phẩm' }]
        });
    }
};

// GET /products/:id - Hiển thị chi tiết sản phẩm
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('supplierId');
        if (!product) {
            req.flash('error', 'Không tìm thấy sản phẩm');
            return res.redirect('/products');
        }

        res.render('products/show', {
            title: `Chi tiết sản phẩm: ${product.name}`,
            product: product
        });
    } catch (error) {
        console.error('Error getting product:', error);
        req.flash('error', 'Không thể tải thông tin sản phẩm');
        res.redirect('/products');
    }
};

// GET /products/:id/edit - Hiển thị form chỉnh sửa sản phẩm
const getEditProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            req.flash('error', 'Không tìm thấy sản phẩm');
            return res.redirect('/products');
        }

        const suppliers = await Supplier.find({}).sort({ name: 1 });

        res.render('products/edit', {
            title: `Chỉnh sửa sản phẩm: ${product.name}`,
            product: product,
            suppliers: suppliers
        });
    } catch (error) {
        console.error('Error getting product for edit:', error);
        req.flash('error', 'Không thể tải thông tin sản phẩm');
        res.redirect('/products');
    }
};

// PUT /products/:id - Cập nhật sản phẩm
const updateProduct = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const suppliers = await Supplier.find({}).sort({ name: 1 });
            return res.render('products/edit', {
                title: 'Chỉnh sửa sản phẩm',
                product: { ...req.body, _id: req.params.id },
                suppliers: suppliers,
                errors: errors.array()
            });
        }

        const { name, price, quantity, supplierId, description, category } = req.body;
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            {
                name,
                price: parseFloat(price),
                quantity: parseInt(quantity),
                supplierId,
                description,
                category
            },
            { new: true, runValidators: true }
        );

        if (!product) {
            req.flash('error', 'Không tìm thấy sản phẩm');
            return res.redirect('/products');
        }

        req.flash('success', 'Cập nhật sản phẩm thành công!');
        res.redirect('/products');
    } catch (error) {
        console.error('Error updating product:', error);
        req.flash('error', 'Không thể cập nhật sản phẩm');
        res.redirect('/products');
    }
};

// DELETE /products/:id - Xóa sản phẩm
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            req.flash('error', 'Không tìm thấy sản phẩm');
            return res.redirect('/products');
        }

        req.flash('success', 'Xóa sản phẩm thành công!');
        res.redirect('/products');
    } catch (error) {
        console.error('Error deleting product:', error);
        req.flash('error', 'Không thể xóa sản phẩm');
        res.redirect('/products');
    }
};

// GET /products/search - Tìm kiếm sản phẩm
const searchProducts = async (req, res) => {
    try {
        const { q, category, minPrice, maxPrice } = req.query;
        let query = {};

        if (q) {
            query.$or = [
                { name: { $regex: q, $options: 'i' } },
                { description: { $regex: q, $options: 'i' } }
            ];
        }

        if (category) {
            query.category = { $regex: category, $options: 'i' };
        }

        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = parseFloat(minPrice);
            if (maxPrice) query.price.$lte = parseFloat(maxPrice);
        }

        const products = await Product.find(query)
            .populate('supplierId', 'name')
            .sort({ createdAt: -1 });

        res.render('products/search', {
            title: 'Kết quả tìm kiếm',
            products: products,
            searchQuery: req.query
        });
    } catch (error) {
        console.error('Error searching products:', error);
        req.flash('error', 'Không thể tìm kiếm sản phẩm');
        res.redirect('/products');
    }
};

module.exports = {
    getAllProducts,
    getNewProduct,
    createProduct,
    getProductById,
    getEditProduct,
    updateProduct,
    deleteProduct,
    searchProducts
};

