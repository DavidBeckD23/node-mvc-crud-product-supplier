const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Tên sản phẩm là bắt buộc'],
        trim: true,
        minlength: [2, 'Tên sản phẩm phải có ít nhất 2 ký tự'],
        maxlength: [100, 'Tên sản phẩm không được vượt quá 100 ký tự']
    },
    price: {
        type: Number,
        required: [true, 'Giá sản phẩm là bắt buộc'],
        min: [0, 'Giá sản phẩm không được âm'],
        max: [999999999, 'Giá sản phẩm quá lớn']
    },
    quantity: {
        type: Number,
        required: [true, 'Số lượng sản phẩm là bắt buộc'],
        min: [0, 'Số lượng sản phẩm không được âm'],
        max: [999999, 'Số lượng sản phẩm quá lớn']
    },
    supplierId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Supplier',
        required: [true, 'Nhà cung cấp là bắt buộc']
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Mô tả không được vượt quá 500 ký tự']
    },
    category: {
        type: String,
        trim: true,
        maxlength: [50, 'Danh mục không được vượt quá 50 ký tự']
    }
}, {
    timestamps: true
});

// Index for better performance
productSchema.index({ name: 1 });
productSchema.index({ supplierId: 1 });
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });

// Virtual for total value (price * quantity)
productSchema.virtual('totalValue').get(function () {
    return this.price * this.quantity;
});

// Virtual for supplier information
productSchema.virtual('supplier', {
    ref: 'Supplier',
    localField: 'supplierId',
    foreignField: '_id',
    justOne: true
});

// Ensure virtual fields are serialized
productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });

// Pre-save middleware to validate supplier exists
productSchema.pre('save', async function (next) {
    if (this.isModified('supplierId')) {
        const Supplier = mongoose.model('Supplier');
        const supplier = await Supplier.findById(this.supplierId);
        if (!supplier) {
            const error = new Error('Nhà cung cấp không tồn tại');
            return next(error);
        }
    }
    next();
});

module.exports = mongoose.model('Product', productSchema);

