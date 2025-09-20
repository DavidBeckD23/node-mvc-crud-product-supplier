const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const supplierController = require('../controllers/supplierController');

// Validation rules
const supplierValidation = [
    body('name')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Tên nhà cung cấp phải có từ 2-100 ký tự'),
    body('address')
        .trim()
        .isLength({ min: 5, max: 200 })
        .withMessage('Địa chỉ phải có từ 5-200 ký tự'),
    body('phone')
        .trim()
        .isLength({ min: 10, max: 15 })
        .withMessage('Số điện thoại phải có từ 10-15 ký tự')
        .matches(/^[0-9+\-\s()]+$/)
        .withMessage('Số điện thoại không hợp lệ')
];

// Routes
router.get('/', supplierController.getAllSuppliers);
router.get('/new', supplierController.getNewSupplier);
router.post('/', supplierValidation, supplierController.createSupplier);
router.get('/:id', supplierController.getSupplierById);
router.get('/:id/edit', supplierController.getEditSupplier);
router.put('/:id', supplierValidation, supplierController.updateSupplier);
router.delete('/:id', supplierController.deleteSupplier);

module.exports = router;

