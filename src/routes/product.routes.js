const express = require('express');
const upload = require('../middlewares/upload.middleware');
const productController = require('../controllers/product.controller');

const router = express.Router();

router.post('/', upload.single('image'), productController.createProduct);
router.get('/', productController.getActiveProducts);
router.patch('/:id/deactivate', productController.deactivateProduct);

module.exports = router;
