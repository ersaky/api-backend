// Express modülünü import ediyoruz
import express from 'express';
// File system modülünü import ediyoruz
import { readFileSync } from 'fs';

// Express uygulamasını oluşturuyoruz
const app = express();

// JSON verilerini işleyebilmek için middleware ekliyoruz
app.use(express.json());

// Port numarasını belirliyoruz
const PORT = 3001;

// products.json dosyasını okuyoruz
const productsData = JSON.parse(
    readFileSync('data/products.json', 'utf-8')
);

// Loglama middleware'i
const loggerMiddleware = (req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
};


// Middleware'leri uyguluyoruz
app.use(loggerMiddleware);

// Tüm ürünleri getiren endpoint
app.get('/api/products', (req, res, next) => {
    try {
        res.json(productsData.products);
    } catch (error) {
        next(error);
    }
});

// Ürünleri filtreleyen endpoint
app.get('/api/products/filter', (req, res, next) => {
    try {
        // Query parametrelerini alıyoruz
        const { category, minPrice, maxPrice, minStock } = req.query;
        
        // Filtreleme işlemi
        let filteredProducts = [...productsData.products];
        
        // Kategori filtresi
        if (category) {
            filteredProducts = filteredProducts.filter(
                product => product.category.toLowerCase() === category.toLowerCase()
            );
        }
        
        // Minimum fiyat filtresi
        if (minPrice) {
            const minPriceNum = parseFloat(minPrice);
            if (isNaN(minPriceNum)) {
                throw new Error('Geçersiz minimum fiyat değeri');
            }
            filteredProducts = filteredProducts.filter(
                product => product.price >= minPriceNum
            );
        }
        
        // Maksimum fiyat filtresi
        if (maxPrice) {
            const maxPriceNum = parseFloat(maxPrice);
            if (isNaN(maxPriceNum)) {
                throw new Error('Geçersiz maksimum fiyat değeri');
            }
            filteredProducts = filteredProducts.filter(
                product => product.price <= maxPriceNum
            );
        }
        
        // Minimum stok filtresi
        if (minStock) {
            const minStockNum = parseInt(minStock);
            if (isNaN(minStockNum)) {
                throw new Error('Geçersiz minimum stok değeri');
            }
            filteredProducts = filteredProducts.filter(
                product => product.stock >= minStockNum
            );
        }
        
        res.json(filteredProducts);
    } catch (error) {
        next(error);
    }
});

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