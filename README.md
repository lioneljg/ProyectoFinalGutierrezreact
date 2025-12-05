# Gamer Store - Proyecto Final React JS

E-commerce desarrollado como proyecto final para el curso de React JS. Es una Single Page Application (SPA) orientada a la venta de hardware y periféricos gaming, que utiliza Firebase como backend para almacenamiento de datos y gestión de órdenes de compra.

## 🚀 Características

- **Navegación**: Sistema de enrutamiento utilizando `react-router-dom` para navegar entre categorías y detalles de productos sin recargar la página.
- **Catálogo Dinámico**: Los productos se obtienen en tiempo real desde una base de datos Firestore (colección `items`).
- **Filtrado por Categorías**: Organización de productos en secciones (Monitores, Gabinetes, Sillas Gamer).
- **Detalle de Producto**: Vista individual con descripción, precio y control de stock.
- **Carrito de Compras**:
  - Gestión de estado global mediante `Context API`.
  - Persistencia de items seleccionados mientras se navega.
  - Cálculo automático de subtotales y totales.
  - Control de stock máximo permitido por producto.
- **Checkout y Órdenes**:
  - Formulario de validación de datos del comprador.
  - Generación de órdenes de compra en Firestore (colección `orders`).
  - Confirmación visual con ID de orden único generado por la base de datos.

## 🛠️ Tecnologías Utilizadas

- **React JS** (Vite): Librería principal para la construcción de la interfaz.
- **React Router Dom**: Para el manejo de rutas y navegación.
- **Firebase Firestore**: Base de datos NoSQL en la nube.
- **CSS3**: Estilado personalizado, diseño responsive y Grid Layout.

## 📦 Instalación y Uso

1. **Clonar el repositorio**:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Configuración de Firebase**:
   - El proyecto requiere un archivo `.env` o configurar `src/firebase.js` con tus propias credenciales de Firebase.

4. **Ejecutar el proyecto**:
   ```bash
   npm run dev
   ```

## 📂 Estructura del Proyecto

```
src/
 ├── components/
 │   ├── layout/    (NavBar, CartWidget)
 │   ├── item/      (ItemListContainer, ItemList, Item)
 │   ├── detail/    (ItemDetailContainer, ItemDetail, ItemCount)
 │   ├── cart/      (Cart, CartItem)
 │   └── checkout/  (CheckoutForm, OrderSuccess)
 ├── context/       (CartContext)
 ├── services/      (Configuración y funciones de Firebase)
 └── App.jsx        (Rutas y configuración principal)
```

## 📝 Autor

Proyecto realizado por Gutierrez Lionel para el curso de React JS de coderhouse.
