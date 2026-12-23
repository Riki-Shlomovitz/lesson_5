const express = require('express');
const path = require('path');
const multer = require('multer');
const connectDB = require('./config/db');
const productRoutes = require('./routes/product.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// CORS בסיסי, כדי שאפשר יהיה לפתוח את הקליינט גם מכלי כמו Live Server
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
});

// הגשת הקליינט מהשרת: http://localhost:3000
app.use(express.static(path.join(__dirname, '..', 'client')));

    
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/products', productRoutes);

// טיפול בשגיאות שמגיעות מ-multer (גודל קובץ / סוג קובץ)
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        const message = err.code === 'LIMIT_FILE_SIZE'
            ? 'File is too large (max 10MB)'
            : err.message;
        return res.status(400).json({ success: false, message });
    }
    res.status(err.status || 500).json({ success: false, message: err.message });
});

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
};
startServer();  
