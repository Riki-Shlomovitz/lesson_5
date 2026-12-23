const Product = require('../models/product.model');

// פונקציית עזר ליצירת שגיאה עם status code
const createError = (message, status) => {
    const error = new Error(message);
    error.status = status;
    return error;
};

const createProduct = async (data, file) => {
    const price = Number(data.price);

    if (isNaN(price) || price < 10) {
        throw createError('Price must be at least 10', 400);
    }

    if (!file) {
        throw createError('Image is required', 400);
    }

    const product = await Product.create({
        name: data.name,
        price,
        description: data.description,
        imagePath: `/uploads/${file.filename}`
    });

    return product;
};

const getActiveProducts = async () => {
    return await Product.find({ isActive: true });
};

const deactivateProduct = async (id) => {
    const product = await Product.findByIdAndUpdate(
        id,
        { isActive: false },
        { new: true } // מחזיר את המסמך אחרי העדכון
    );

    if (!product) {
        throw createError('Product not found', 404);
    }

    return product;
};

module.exports = {
    createProduct,
    getActiveProducts,
    deactivateProduct
};
