const Supplier = require('../models/Supplier');
const Product = require('../models/Product');
const { validationResult } = require('express-validator');

// GET /suppliers - Hiển thị danh sách nhà cung cấp
const getAllSuppliers = async (req, res) => {
    try {
        const suppliers = await Supplier.find({})
            .populate('productsCount')
            .sort({ createdAt: -1 });

        res.render('suppliers/index', {
            title: 'Danh sách nhà cung cấp',
            suppliers: suppliers
        });
    } catch (error) {
        console.error('Error getting suppliers:', error);
        res.status(500).render('error', {
            title: 'Lỗi',
            message: 'Không thể tải danh sách nhà cung cấp'
        });
    }
};

// GET /suppliers/new - Hiển thị form tạo nhà cung cấp mới
const getNewSupplier = (req, res) => {
    res.render('suppliers/new', {
        title: 'Thêm nhà cung cấp mới',
        supplier: {}
    });
};

// POST /suppliers - Tạo nhà cung cấp mới
const createSupplier = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('suppliers/new', {
                title: 'Thêm nhà cung cấp mới',
                supplier: req.body,
                errors: errors.array()
            });
        }

        const { name, address, phone } = req.body;
        const supplier = new Supplier({ name, address, phone });
        await supplier.save();

        req.flash('success', 'Tạo nhà cung cấp thành công!');
        res.redirect('/suppliers');
    } catch (error) {
        console.error('Error creating supplier:', error);
        req.flash('error', 'Không thể tạo nhà cung cấp');
        res.render('suppliers/new', {
            title: 'Thêm nhà cung cấp mới',
            supplier: req.body,
            errors: [{ msg: 'Có lỗi xảy ra khi tạo nhà cung cấp' }]
        });
    }
};

// GET /suppliers/:id - Hiển thị chi tiết nhà cung cấp
const getSupplierById = async (req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        if (!supplier) {
            req.flash('error', 'Không tìm thấy nhà cung cấp');
            return res.redirect('/suppliers');
        }

        const products = await Product.find({ supplierId: supplier._id })
            .sort({ createdAt: -1 });

        res.render('suppliers/show', {
            title: `Chi tiết nhà cung cấp: ${supplier.name}`,
            supplier: supplier,
            products: products
        });
    } catch (error) {
        console.error('Error getting supplier:', error);
        req.flash('error', 'Không thể tải thông tin nhà cung cấp');
        res.redirect('/suppliers');
    }
};

// GET /suppliers/:id/edit - Hiển thị form chỉnh sửa nhà cung cấp
const getEditSupplier = async (req, res) => {
    try {
        const supplier = await Supplier.findById(req.params.id);
        if (!supplier) {
            req.flash('error', 'Không tìm thấy nhà cung cấp');
            return res.redirect('/suppliers');
        }

        res.render('suppliers/edit', {
            title: `Chỉnh sửa nhà cung cấp: ${supplier.name}`,
            supplier: supplier
        });
    } catch (error) {
        console.error('Error getting supplier for edit:', error);
        req.flash('error', 'Không thể tải thông tin nhà cung cấp');
        res.redirect('/suppliers');
    }
};

// PUT /suppliers/:id - Cập nhật nhà cung cấp
const updateSupplier = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('suppliers/edit', {
                title: 'Chỉnh sửa nhà cung cấp',
                supplier: { ...req.body, _id: req.params.id },
                errors: errors.array()
            });
        }

        const { name, address, phone } = req.body;
        const supplier = await Supplier.findByIdAndUpdate(
            req.params.id,
            { name, address, phone },
            { new: true, runValidators: true }
        );

        if (!supplier) {
            req.flash('error', 'Không tìm thấy nhà cung cấp');
            return res.redirect('/suppliers');
        }

        req.flash('success', 'Cập nhật nhà cung cấp thành công!');
        res.redirect('/suppliers');
    } catch (error) {
        console.error('Error updating supplier:', error);
        req.flash('error', 'Không thể cập nhật nhà cung cấp');
        res.redirect('/suppliers');
    }
};

// DELETE /suppliers/:id - Xóa nhà cung cấp
const deleteSupplier = async (req, res) => {
    try {
        // Kiểm tra xem nhà cung cấp có sản phẩm không
        const productsCount = await Product.countDocuments({ supplierId: req.params.id });
        if (productsCount > 0) {
            req.flash('error', `Không thể xóa nhà cung cấp vì còn ${productsCount} sản phẩm`);
            return res.redirect('/suppliers');
        }

        const supplier = await Supplier.findByIdAndDelete(req.params.id);
        if (!supplier) {
            req.flash('error', 'Không tìm thấy nhà cung cấp');
            return res.redirect('/suppliers');
        }

        req.flash('success', 'Xóa nhà cung cấp thành công!');
        res.redirect('/suppliers');
    } catch (error) {
        console.error('Error deleting supplier:', error);
        req.flash('error', 'Không thể xóa nhà cung cấp');
        res.redirect('/suppliers');
    }
};

module.exports = {
    getAllSuppliers,
    getNewSupplier,
    createSupplier,
    getSupplierById,
    getEditSupplier,
    updateSupplier,
    deleteSupplier
};

