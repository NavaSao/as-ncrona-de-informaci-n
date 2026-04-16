# Práctica: Presentación Asíncrona en un Sitio Web

Este repositorio contiene la entrega de la práctica "Presentación asíncrona de información en un sitio web", en la que se ha desarrollado un eCommerce completo integrando un backend en Node.js y un frontend dinámico operando con la Fetch API.

## Servidor Express
Se implementó un servidor ligero usando la librería `express` mediante Node.js en el archivo `server.js`. Éste levanta el entorno de la página web (carpeta estática `public/`) y expone simultáneamente nuestra propia **API REST** a través la ruta `http://localhost:3000/api/productos`.
Lo que lo hace interesante es que se inyectó a propósito una función de la computadora `setTimeout` para secuestrar el envío del inventario durante 1.5 segundos. Esto obliga al frontend a comportarse asíncronamente y "esperar" pacientemente sin paralizar el sitio web real del cliente.

## Evidencias de Funcionamiento
*Video interactivo (generado automáticamente)*

![Evidencia del Funcionamiento Asíncrono](assets/evidencia.webp)

## Investigación de Asincronía

1. **¿Qué significa que JavaScript es de un solo hilo (single-threaded) y cómo maneja las operaciones asíncronas?**
   Que sea de un solo hilo significa que internamente JS solo tiene "un par de manos" operando simultáneamente (el *Call Stack* de ejecución principal). Solo puede correr un bloque de código a la vez de arriba hacia abajo. Sin embargo, puede manejar operaciones asíncronas porque delega las tareas "pesadas" o lentas (como descargar una imagen o leer un puerto de red) a las APIS C++ u otros hilos del propio navegador y de Node. Esta técnica permite que la alerta principal de un usuario, el scroll y el sitio web fluyan sin que todo se quede totalmente congelado por esperar cosas de fondo. A esto se le conoce como el "Event Loop".

2. **¿Qué hace el método `fetch()` internamente y qué devuelve?**
   El método `fetch()` es el encargado principal de realizar solicitudes HTTP desde el cliente (tu navegador) a un servidor lejano para intercambiar paquetes de información (por ejemplo, un archivo JSON). Fetch pertenece totalmente al mundo asíncrono y devuelve de inmediato un objeto de tipo **Promise** (Promesa) que representa la inminente finalización o fracaso de esa solicitud de red, y contiene la variable response encapsulada a la espera de llegar.

3. **¿Qué es una "Promise" (promesa) en JavaScript y cuáles son sus posibles estados?**
   Una "Promise" es una especie de *"contrato verbal"* entre tu código y la computadora que engrana la asincronía. Permite seguir leyendo código sin bloquearse bajo la promesa de que la información regresará en cualquier momento del futuro.
 Sus tres estados son:
   - **`pending` (Pendiende):** Acabas de dar la orden a Fetch, y estás literalmente cruzado de brazos esperando.
   - **`fulfilled` (Cumplida / Resuelta):** La operación tuvo un éxito, ya te entregaron el JSON o el paquete.
   - **`rejected` (Rechazada):** Hubo un error de Internet, el servidor falló, no regresaron los datos.

4. **Explica brevemente qué significan las palabras clave `async` y `await` y cómo se relacionan con las promesas.**
   Se introdujeron en las actualizaciones modernas para escribir promesas sin tanta "basura" visual ni cascadas (`.then().then()`). 
   - `async` (Asíncrono) se coloca delante de funciones enteras, marcándolas para siempre como asíncronas y obligándolas a regresar automáticamente una **Promesa**.
   - `await` (Esperar), por el contrario, solo puede existir dentro del reino del `async` y se coloca junto a operaciones lentas. Su único propósito vital es poner pausa a la ejecución de ésa función nada más, hasta que la Promesa de al lado obtenga sus resoluciones felices o de rechazo; luego extrae el resultado de madera nativa como si la programación fuera antigua y lineal.
