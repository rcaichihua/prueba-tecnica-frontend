// TAREA: Implementar la lógica para obtener datos y dibujar el gráfico

let myChart = null;

async function initWidgetRecaudacion() {
    console.log("Iniciando carga de gráfico...");
    
    // 1. Consumir API: /api/reporte/recaudacion
    // TIPS: Usar async/await y fetch()
    
    // 2. Procesar los datos (Separar Labels y Datasets)
    
    // 3. Destruir gráfico anterior si existe (para evitar bugs de superposición)
    // if (myChart) myChart.destroy();

    // 4. Configurar Chart.js en el canvas con ID 'chartRecaudacion'
    // REQUISITOS:
    // - Tipo: Linea (Line Chart)
    // - Dos series: 'Proyectado' (Gris punteado) y 'Recaudado' (Azul o Verde sólido)
    // - Eje Y debe comenzar en 0
    // - Tooltip debe mostrar "S/ " antes del número.
    
    console.log("Gráfico renderizado correctamente.");
}

// Ejecutar al inicio
document.addEventListener('DOMContentLoaded', initWidgetRecaudacion);