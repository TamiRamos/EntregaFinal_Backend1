# Ámbar Nails - E-commerce Backend

Proyecto de e-commerce desarrollado para Ámbar Nails, que permite gestionar productos, consultar un catálogo, administrar carritos de compra y visualizar actualizaciones de productos en tiempo real.

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- Handlebars
- Socket.IO
- JavaScript
- HTML y CSS

## Instalación y ejecución

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/TamiRamos/EntregaFinal_Backend1.git
   ```

2. Ingresar a la carpeta del proyecto:

   ```bash
   cd ecommerce-backend
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Configurar las variables de entorno. Crear un archivo `.env` dentro de la carpeta `src`, con los siguientes datos:

   ```env
   MONGO_URL=tu_url_de_conexion_a_mongodb
   PORT=8080
   ```

5. Iniciar el servidor en modo desarrollo:

   ```bash
   npm run dev
   ```

   También se puede iniciar en modo normal con:

   ```bash
   npm start
   ```

6. Abrir el navegador en:

   `http://localhost:8080`

## Rutas de vistas

| Método | Ruta | Función |
|---|---|---|
| GET | `/` | Muestra la vista del carrito de compras. |
| GET | `/products` | Muestra el catálogo con filtros y paginación. |
| GET | `/products/:pid` | Muestra el detalle de un producto según su ID. |
| GET | `/realtimeproducts` | Muestra el panel de gestión de productos en tiempo real. |
| GET | `/thankyou` | Muestra el resumen de la compra. |
| GET | `/health` | Comprueba que el servidor se encuentre funcionando. |

## API de productos

Base: `/api/products`

| Método | Ruta | Función |
|---|---|---|
| GET | `/api/products` | Obtiene los productos con paginación, filtros y ordenamiento. |
| GET | `/api/products/:pid` | Busca un producto por su ID. |
| POST | `/api/products` | Crea un producto nuevo. |
| PUT | `/api/products/:pid` | Modifica los datos de un producto existente. |
| DELETE | `/api/products/:pid` | Elimina un producto por su ID. |

### Parámetros de consulta

La consulta de productos permite utilizar los siguientes parámetros:

- `limit`: cantidad de productos por página.
- `page`: número de página.
- `sort`: ordenamiento por precio (`asc` o `desc`).
- `category`: filtra por categoría.
- `status`: filtra por disponibilidad (`true` o `false`).

Ejemplo:

`/api/products?limit=10&page=1&category=manicura&sort=asc`

## API de carritos

Base: `/api/carts`

| Método | Ruta | Función |
|---|---|---|
| POST | `/api/carts` | Crea un carrito nuevo. |
| GET | `/api/carts` | Obtiene todos los carritos registrados. |
| GET | `/api/carts/:cid` | Obtiene un carrito por su ID. |
| POST | `/api/carts/:cid/product/:pid` | Agrega un producto al carrito. |
| PUT | `/api/carts/:cid/product/:pid` | Actualiza la cantidad de un producto. |
| DELETE | `/api/carts/:cid/product/:pid` | Elimina un producto del carrito. |
| DELETE | `/api/carts/:cid/empty` | Vacía el carrito. |
| DELETE | `/api/carts/:cid` | Elimina un carrito completo. |

## Funcionalidades principales

### Gestión de productos

- Alta de productos mediante un formulario.
- Modificación y eliminación de productos mediante la API.
- Reposición de stock cuando se carga un producto que ya existe.
- Control de stock y disponibilidad.
- Actualización de productos en tiempo real mediante Socket.IO.

### Catálogo

- Visualización de productos.
- Paginación de resultados.
- Filtros por categoría y disponibilidad.
- Ordenamiento por precio.
- Acceso al detalle de cada producto mediante su ID.

### Carrito de compras

- Creación de carritos.
- Agregar productos al carrito.
- Aumentar y disminuir cantidades.
- Eliminar productos individualmente.
- Vaciar el carrito.
- Control de disponibilidad y stock.
- Cálculo del subtotal de cada producto y del total de la compra.

### Finalización de compra

Al finalizar la compra, se genera un resumen con los productos seleccionados, sus cantidades y el total. El resumen se conserva en el almacenamiento local del navegador y el carrito se vacía.

## Base de datos

La persistencia de información se realiza mediante MongoDB y Mongoose.

Se utilizan modelos para productos y carritos. Los carritos almacenan referencias a los productos mediante ObjectId y permiten recuperar sus datos completos mediante `populate()`.

## Socket.IO

Se utiliza Socket.IO para establecer una comunicación en tiempo real entre el servidor y las vistas.

Los eventos implementados son:

- `product:created`: informa cuando se crea un producto.
- `product:updated`: informa cuando se modifica un producto.
- `product:deleted`: informa cuando se elimina un producto.

De esta manera, las vistas pueden actualizar la información cuando se realizan cambios en los productos, sin necesidad de actualizar manualmente la página de administración.

## Estructura del proyecto

El proyecto está organizado siguiendo una estructura por capas:

- `config`: configuración de la aplicación y conexión a la base de datos.
- `controllers`: controladores que gestionan las solicitudes.
- `dao`: acceso directo a los datos.
- `models`: modelos de Mongoose.
- `repositories`: comunicación entre los servicios y los DAO.
- `routes`: definición de las rutas.
- `services`: lógica de negocio.
- `sockets`: configuración y eventos de Socket.IO.
- `views`: vistas desarrolladas con Handlebars.
- `public`: archivos estáticos, estilos y JavaScript del cliente.

