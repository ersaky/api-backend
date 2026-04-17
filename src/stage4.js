// Express modülünü import ediyoruz
import express from 'express';
// Products router'ını import ediyoruz
import productsRouter from './routes/products.js';

// Express uygulamasını oluşturuyoruz
const app = express();

// JSON verilerini işleyebilmek için middleware ekliyoruz
app.use(express.json());

// Port numarasını belirliyoruz
const PORT = 3001;

// Loglama middleware'i
const loggerMiddleware = (req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
};
// API Key kontrolü middleware'i
const apiKeyMiddleware = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    
    if (!apiKey) {
        return res.status(401).json({
            error: 'API Key gerekli'
        });
    }
    
    if (apiKey !== 'test-api-key-123') {
        return res.status(403).json({
            error: 'Geçersiz API Key'
        });
    }
    
    next();
};

// Middleware'leri uyguluyoruz
app.use(loggerMiddleware);

app.use('/api', apiKeyMiddleware);
// Products router'ını kullanıyoruz
app.use('/api/products', productsRouter);

// 404 hata middleware'i
app.use((req, res, next) => {
    res.status(404).json({
        error: 'Endpoint bulunamadı'
    });
});

// Genel hata yakalama middleware'i
app.use((err, req, res, next) => {
    console.error(err.stack);
    
    res.status(500).json({
        error: 'Sunucu hatası',
        message: err.message
    });
});

// Sunucuyu başlatıyoruz
app.listen(PORT, () => {
    console.log(`Server ${PORT} portunda çalışıyor`);
}); 