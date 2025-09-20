const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const productController = require('../controllers/productController');

// Validation rules
const productValidation = [
    body('name')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Tên sản phẩm phải có từ 2-100 ký tự'),
    body('price')
        .isFloat({ min: 0, max: 999999999 })
        .withMessage('Giá sản phẩm phải là số dương và nhỏ hơn 999,999,999'),
    body('quantity')
        .isInt({ min: 0, max: 999999 })
        .withMessage('Số lượng phải là số nguyên dương và nhỏ hơn 999,999'),
    body('supplierId')
        .isMongoId()
        .withMessage('Nhà cung cấp không hợp lệ'),
    body('description')
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage('Mô tả không được vượt quá 500 ký tự'),
    body('category')
        .optional()
        .trim()
        .isLength({ max: 50 })
        .withMessage('Danh mục không được vượt quá 50 ký tự')
];

// Routes
router.get('/', productController.getAllProducts);
router.get('/new', productController.getNewProduct);
router.post('/', productValidation, productController.createProduct);
router.get('/search', productController.searchProducts);
router.get('/:id', productController.getProductById);
router.get('/:id/edit', productController.getEditProduct);
router.put('/:id', productValidation, productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;

