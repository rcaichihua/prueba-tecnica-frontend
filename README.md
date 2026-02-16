# 🚀 Prueba Técnica - Dashboard SBLM (Frontend Sandbox)

Este proyecto es un entorno de prueba ("Sandbox") diseñado para el desarrollo de nuevos componentes gráficos para el sistema de gestión de la SBLM. Simula un backend y sirve los archivos estáticos necesarios.

## 📋 Requisitos Previos

* **Node.js** (Versión 14 o superior)
* **Git**

## 🛠️ Instalación y Ejecución

Sigue estos pasos para levantar el proyecto en tu máquina local:

1.  **Clonar el repositorio:**
    ```bash
    git clone <URL_DE_TU_REPO_AQUI>
    cd Prueba
    ```

2.  **Instalar dependencias:**
    Ejecuta el siguiente comando para descargar las librerías necesarias (Express, etc.):
    ```bash
    npm install
    ```

3.  **Iniciar el servidor:**
    ```bash
    node server.js
    ```

4.  **Ver en navegador:**
    Abre tu navegador (Chrome/Edge) e ingresa a:
    `http://localhost:3001`

---

## 🎯 Tarea Asignada: Gráfico de Recaudación

El objetivo es implementar un gráfico de líneas utilizando la librería **Chart.js** (ya incluida en el proyecto) que consuma datos dinámicos desde nuestra API simulada.

### Archivos de trabajo:
* **HTML:** `public/index.html` (Ya contiene el canvas con ID `chartRecaudacion`).
* **JS:** `public/js/widget.js` (**Aquí debes escribir tu código**).

### Requerimientos Funcionales:
1.  Consumir el endpoint `/api/reporte/recaudacion` usando `fetch()` o `async/await`.
2.  Renderizar un gráfico de tipo **Línea (Line Chart)**.
3.  Mostrar dos series de datos comparativas:
    * **Proyectado:** (Sugerencia visual: Línea gris o punteada).
    * **Recaudado:** (Sugerencia visual: Línea sólida de color principal).
4.  El gráfico debe ser **responsive** (adaptarse al contenedor).

### Referencia de API
**Endpoint:** `GET /api/reporte/recaudacion`

**Respuesta de ejemplo (JSON):**
```json
[
  { 
    "Periodo": "2025-09", 
    "Mes": "Septiembre", 
    "Proyectado": 150000.00, 
    "Recaudado": 145000.50 
  },
  ...
]