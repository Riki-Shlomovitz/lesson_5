const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'name is required'],
        trim: true
    },
    price: {
        type: Number,
        required: [true, 'price is required'],
        validate: {
            validator: (value) => value > 0,
            message: 'price must be greater than 0'
        }
    },
    description: {
        type: String
    },
    imagePath: {
        type: String
    },
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Product', productSchema);
