const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.static('public'));

// --- API SIMULADA (MOCK) ---
// Esto simula lo que devolvería tu SQL Server
app.get('/api/reporte/recaudacion', (req, res) => {
    const data = [
        { Periodo: '2025-09', Mes: 'Septiembre', Proyectado: 150000.00, Recaudado: 145000.50 },
        { Periodo: '2025-10', Mes: 'Octubre',    Proyectado: 152000.00, Recaudado: 138000.20 },
        { Periodo: '2025-11', Mes: 'Noviembre',  Proyectado: 155000.00, Recaudado: 156000.00 },
        { Periodo: '2025-12', Mes: 'Diciembre',  Proyectado: 160000.00, Recaudado: 159500.80 },
        { Periodo: '2026-01', Mes: 'Enero',      Proyectado: 158000.00, Recaudado: 120000.00 },
        { Periodo: '2026-02', Mes: 'Febrero',    Proyectado: 158000.00, Recaudado: 95000.00 }
    ];
    
    // Simulamos un pequeño delay de red
    setTimeout(() => {
        res.json(data);
    }, 500);
});

const PORT = 3001; // Puerto diferente al tuyo para no chocar
app.listen(PORT, () => {
    console.log(`🚀 Proyecto Prueba corriendo en http://localhost:${PORT}`);
});