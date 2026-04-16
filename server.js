const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware para servir los archivos del frontend estático
app.use(express.static(path.join(__dirname, 'public')));

// Datos artificiales en memoria (Inventario)
const productos = [
    { id: 1, nombre: 'Laptop Gamer Pro', precio: 1299, src: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500', categoria: 'tecnologia' },
    { id: 2, nombre: 'Audífonos Noise Cancelling', precio: 199, src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', categoria: 'accesorios' },
    { id: 3, nombre: 'Teclado Mecánico RGB', precio: 89, src: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500', categoria: 'accesorios' },
    { id: 4, nombre: 'Monitor 4K UltraWide', precio: 450, src: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500', categoria: 'tecnologia' },
    { id: 5, nombre: 'Silla Ergonómica Premium', precio: 300, src: 'https://images.unsplash.com/photo-1592078615290-033158dd7d44?w=500', categoria: 'oficina' },
    { id: 6, nombre: 'Escritorio Elevable Ajustable', precio: 599, src: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500', categoria: 'oficina' }
];

// Endpoint GET simulando asincronía y retraso (1.5s)
app.get('/api/productos', (req, res) => {
    console.log('[Servidor] Recibida solicitud para /api/productos. Iniciando delay asíncrono...');
    setTimeout(() => {
        res.json(productos);
        console.log('[Servidor] Respuesta de inventario enviada exitosamente.');
    }, 1500); // 1.5 segundos de retraso
});

// Arrancar servidor
app.listen(PORT, () => {
    console.log(`✅ Servidor Express en línea y sirviendo en http://localhost:${PORT}`);
});
