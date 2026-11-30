# Ámbar Nails - E-commerce Backend

Proyecto Backend desarrollado con Node.js, Express, MongoDB, Mongoose, Handlebars y Socket.IO.

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- Handlebars
- Socket.IO

## Instalación

1. Instalar las dependencias:

```bash
npm install
```

2. Crear el archivo `src/.env` utilizando `src/.env.example` como referencia.

3. Configurar la conexión con MongoDB.

4. Iniciar el servidor:

```bash
npm run dev
```

El servidor estará disponible en:

http://localhost:8080

## Funcionalidades

### Productos
- Crear, consultar, modificar y eliminar productos.
- Filtrar productos.
- Ordenar por precio.
- Paginación.

### Carritos
- Crear y consultar carritos.
- Agregar productos.
- Modificar cantidades.
- Eliminar productos.
- Vaciar y eliminar carritos.
- Validación de stock.

### Base de datos
- Persistencia con MongoDB y Mongoose.
- Relaciones entre carritos y productos mediante ObjectId.
- Uso de `populate()`.

### Vistas
- `/`: carrito de compras.
- `/products`: catálogo de productos.
- `/thankyou`: resumen de compra.
- `/realtimeproducts`: productos en tiempo real.

### Socket.IO
Actualización automática de productos cuando se crean, modifican o eliminan.

## Arquitectura

El proyecto está organizado en capas:

- Routes
- Controllers
- Services
- Repositories
- DAO
- Models
- Views

