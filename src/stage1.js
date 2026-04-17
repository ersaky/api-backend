// Express modülünü import ediyoruz
import express from 'express';

// Express uygulamasını oluşturuyoruz
const app = express();

// JSON verilerini işleyebilmek için middleware ekliyoruz
app.use(express.json());

// Port numarasını belirliyoruz
const PORT = 3001;

// GET isteği örneği
// Bu endpoint'e GET isteği yapıldığında çalışır
app.get('/api/hello', (req, res) => {
  res.status(200).json({
        message: 'Merhaba! Bu bir GET isteği örneğidir.'
    });
});

// POST isteği örneği
// Bu endpoint'e POST isteği yapıldığında çalışır
app.post('/api/message', (req, res) => {
    // req.body ile gelen veriyi alıyoruz
    const message = req.body.message;
    
    res.json({
        received: true,
        message: `Gönderdiğiniz mesaj: ${message}`
    });
});

// PUT isteği örneği
// Bu endpoint'e PUT isteği yapıldığında çalışır
app.put('/api/update/:id', (req, res) => {
    // URL'den id parametresini alıyoruz
    const id = req.params.id;
    // req.body ile gelen veriyi alıyoruz
    const data = req.body;
    
    res.json({
        message: `${id} ID'li kayıt güncellendi`,
        data: data
    });
});

// DELETE isteği örneği
// Bu endpoint'e DELETE isteği yapıldığında çalışır
app.delete('/api/delete/:id', (req, res) => {
    // URL'den id parametresini alıyoruz
    const id = req.params.id;
    
    res.json({
        message: `${id} ID'li kayıt silindi`
    });
});

// Sunucuyu başlatıyoruz
app.listen(PORT, () => {
    console.log(`Server ${PORT} portunda çalışıyor`);
}); 