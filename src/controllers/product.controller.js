const productService = require('../services/product.service');

// ממפה שגיאה ל-status code מתאים
const handleError = (res, error) => {
    let status = error.status || 500;

    if (error.name === 'ValidationError') status = 400; // שגיאת ולידציה של mongoose
    if (error.name === 'CastError') status = 400;       // id לא תקין

    res.status(status).json({ success: false, message: error.message });
};

const createProduct = async (req, res) => {
    try {
        const product = await productService.createProduct(req.body, req.file);
        res.status(201).json({ success: true, data: product });
    } catch (error) {
        handleError(res, error);
    }
};

const getActiveProducts = async (req, res) => {
    try {
        const products = await productService.getActiveProducts();
        res.status(200).json({ success: true, count: products.length, data: products });
    } catch (error) {
        handleError(res, error);
    }
};

const deactivateProduct = async (req, res) => {
    try {
        const product = await productService.deactivateProduct(req.params.id);
        res.status(200).json({ success: true, data: product });
    } catch (error) {
        handleError(res, error);
    }
};

module.exports = {
    createProduct,
    getActiveProducts,
    deactivateProduct
};
