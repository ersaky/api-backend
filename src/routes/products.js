// Express Router'ı import ediyoruz
import express from 'express';
// File system modülünü import ediyoruz
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Router oluşturuyoruz
const router = express.Router();

// Get the directory name of the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// products.json dosyasını okuyoruz
const productsData = JSON.parse(
    readFileSync(join(__dirname, '../data/products.json'), 'utf-8')
);

// Tüm ürünleri getiren endpoint
router.get('/', (req, res) => {
    res.json(productsData.products);
});

// Ürünleri filtreleyen endpoint
router.get('/filter', (req, res) => {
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

// Router'ı export ediyoruz
export default router; 