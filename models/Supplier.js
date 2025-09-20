const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Tên nhà cung cấp là bắt buộc'],
        trim: true,
        minlength: [2, 'Tên nhà cung cấp phải có ít nhất 2 ký tự'],
        maxlength: [100, 'Tên nhà cung cấp không được vượt quá 100 ký tự']
    },
    address: {
        type: String,
        required: [true, 'Địa chỉ là bắt buộc'],
        trim: true,
        minlength: [5, 'Địa chỉ phải có ít nhất 5 ký tự'],
        maxlength: [200, 'Địa chỉ không được vượt quá 200 ký tự']
    },
    phone: {
        type: String,
        required: [true, 'Số điện thoại là bắt buộc'],
        trim: true,
        match: [/^[0-9+\-\s()]+$/, 'Số điện thoại không hợp lệ'],
        minlength: [10, 'Số điện thoại phải có ít nhất 10 ký tự'],
        maxlength: [15, 'Số điện thoại không được vượt quá 15 ký tự']
    }
}, {
    timestamps: true
});

// Index for better performance
supplierSchema.index({ name: 1 });
supplierSchema.index({ phone: 1 });

// Virtual for supplier's products count
supplierSchema.virtual('productsCount', {
    ref: 'Product',
    localField: '_id',
    foreignField: 'supplierId',
    count: true
});

// Ensure virtual fields are serialized
supplierSchema.set('toJSON', { virtuals: true });
supplierSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Supplier', supplierSchema);

