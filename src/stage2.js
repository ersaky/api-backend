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

// Tüm ürünleri getiren endpoint
app.get('/api/products', (req, res) => {
    res.json(productsData.products);
});

// Ürünleri filtreleyen endpoint
app.get('/api/products/filter', (req, res) => {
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
        filteredProducts = filteredProducts.filter(
            product => product.price >= parseFloat(minPrice)
        );
    }
    
    // Maksimum fiyat filtresi
    if (maxPrice) {
        filteredProducts = filteredProducts.filter(
            product => product.price <= parseFloat(maxPrice)
        );
    }
    
    // Minimum stok filtresi
    if (minStock) {
        filteredProducts = filteredProducts.filter(
            product => product.stock >= parseInt(minStock)
        );
    }
    
    res.json(filteredProducts);
});

// Sunucuyu başlatıyoruz
app.listen(PORT, () => {
    console.log(`Server ${PORT} portunda çalışıyor`);
}); 