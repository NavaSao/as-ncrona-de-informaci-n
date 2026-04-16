document.addEventListener('DOMContentLoaded', () => {
    // Referencias al DOM
    const btnCargar = document.getElementById('btn-cargar');
    const panelFiltros = document.getElementById('panel-filtros');
    const contenedorProductos = document.getElementById('contenedor-productos');
    const loader = document.getElementById('loader');
    const estadoInicial = document.getElementById('estado-inicial');
    const btnsFiltro = document.querySelectorAll('.btn-filtro');
    const template = document.getElementById('producto-template');

    // Estado local para almacenar el array recibido desde JSON
    let inventarioGlobal = [];

    // Función Asíncrona Principal: Fetch (GET) al backend Node.js
    async function cargarProductosDesdeServidor() {
        // Manipulación UI: Mostrar el Mini-Reto del Spinner
        estadoInicial.classList.add('hidden');
        contenedorProductos.innerHTML = ''; // Limpia el grid
        contenedorProductos.appendChild(loader); // Mantiene el loader dentro
        loader.classList.remove('hidden');
        
        btnCargar.disabled = true;
        btnCargar.textContent = "Obteniendo datos...";

        try {
            // El API Fetch permite procesar tareas en el entorno asíncrono
            const respuesta = await fetch('http://localhost:3000/api/productos');

            // Validación HTTP manual (fetch no da error de inmediato en 404, etc)
            if (!respuesta.ok) {
                throw new Error(`Error HTTP Status ${respuesta.status}`);
            }

            // Convertir la respuesta del servidor en datos JSON consumibles
            const datos = await respuesta.json();
            
            // Guardar para futuros filtrados locales
            inventarioGlobal = datos;

            // Renderizar la información
            renderizarTarjetas(inventarioGlobal);

            // Mostrar el panel de filtros tras carga exitosa
            panelFiltros.classList.remove('hidden');

        } catch (error) {
            console.error('La petición asíncrona falló:', error);
            contenedorProductos.innerHTML = `
                <div class="estado-mensaje" style="color:#ef4444;">
                    <p>⚠️ Error de Conexión: Asegúrate de que el servidor Node (server.js) esté encendido. Detalle: ${error.message}</p>
                </div>
            `;
        } finally {
            // Se ejecuta SIEMPRE al final de la promesa (sea exitosa o falle)
            loader.classList.add('hidden'); // Ocultar spinner
            btnCargar.disabled = false;
            btnCargar.textContent = "Volver a Cargar Servidor";
        }
    }

    // Renderizado en Pantalla
    function renderizarTarjetas(arregloProductos) {
        // Limpiar para renderizado actual (evita duplicar)
        contenedorProductos.innerHTML = ''; 
        contenedorProductos.appendChild(loader);

        if (arregloProductos.length === 0) {
            contenedorProductos.insertAdjacentHTML('beforeend', `<div class="estado-mensaje"><p>No hay productos que coincidan.</p></div>`);
            return;
        }

        // Leer arreglo e instanciar por cada iteración usando el HTML nativo
        arregloProductos.forEach((prod, index) => {
            const clon = template.content.cloneNode(true);
            clon.querySelector('.titulo-prod').textContent = prod.nombre;
            clon.querySelector('.precio-prod').textContent = `$${prod.precio.toFixed(2)} USD`;
            clon.querySelector('.img-prod').setAttribute('src', prod.src);
            clon.querySelector('.badge-cat').textContent = prod.categoria;
            
            // Se inyecta al DOM con delay simulado para vista asombrosa
            const article = clon.querySelector('.tarjeta-producto');
            article.style.animationDelay = `${index * 0.1}s`;

            contenedorProductos.appendChild(clon);
        });
    }

    // Listener para el botón interactivo asíncrono
    btnCargar.addEventListener('click', cargarProductosDesdeServidor);

    // Mini-Reto 2: Lógica de los botones de filtrado (sobre array en RAM)
    btnsFiltro.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Cambio visual de botón
            btnsFiltro.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            const catObjetivo = e.target.dataset.cat;
            let arregloFiltrado = [];

            if (catObjetivo === 'todo') {
                arregloFiltrado = inventarioGlobal;
            } else {
                arregloFiltrado = inventarioGlobal.filter(p => p.categoria === catObjetivo); // Filter Array method
            }

            // Volver a renderizar sólo la lista reducida sin contactar el backend de nuevo
            renderizarTarjetas(arregloFiltrado);
        });
    });
});
