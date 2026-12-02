# 🧶 Rincón del Crochet

Aplicación web **e-commerce** desarrollada en **React JS** para la tienda artesanal **Rincón del Crochet**, con persistencia en **Firebase Firestore**, autenticación con **Firebase Authentication**, manejo de estado global con **Context API**, diseño adaptable y despliegue en **Vercel**.

---

## ✨ Características Principales

* **Catálogo y Ofertas en Tiempo Real (Firestore):**
  * Vista de inicio (`Home`) con presentación de marca y productos destacados en oferta (`oferta: true`).
  * Catálogo completo (`ItemListContainer`) y vista de detalle de cada tejido (`ItemDetailContainer`), con formato de moneda local (`es-AR` / `ARS`) y modal para ampliar imágenes.
* **Carrito de Compras Global (`CarritoContext`):**
  * Agregar productos, actualizar cantidades respetando el stock disponible, eliminar ítems, vaciar el carrito y persistir el estado en `localStorage`.
  * Contador global de unidades sincronizado en la barra de navegación.
* **Autenticación y Rutas Protegidas (`AuthContext`):**
  * Inicio de sesión y registro mediante Firebase Authentication (`Login`).
  * Rutas protegidas (`RutaProtegida`) y accesos administrativos para el usuario administrador (`jael.guerra@gmail.com`).
* **Panel de Administración (CRUD en Firestore):**
  * **Productos:** Crear, leer, editar y eliminar productos (`AgregarProducto` y `AdminProductos`) con validación de nombre, precio mayor a 0 y stock.
  * **Cupones:** Crear y eliminar cupones de descuento en la colección `cupones` (`GestionCupones`).
* **Sección Nosotros (`About`):**
  * Presentación del taller y lectura dinámica del equipo desde la colección `equipo` en Firestore, junto con información para encargos personalizados.

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** React JS, React Router DOM, Context API
* **Estilos:** CSS modular y utilidades de Tailwind CSS
* **Backend / BaaS:** Firebase (Authentication y Cloud Firestore)
* **Gestor de paquetes:** `pnpm`
* **Despliegue:** Vercel

---

## 📁 Estructura del Proyecto

```text
src/
├── components/
│   ├── About.jsx
│   ├── AgregarProducto.jsx
│   ├── AdminProductos.jsx
│   ├── Footer.jsx
│   ├── Footer.css
│   ├── GestionCupones.jsx
│   ├── Header.jsx
│   ├── Home.jsx
│   ├── Item.jsx
│   ├── Login.jsx
│   ├── Navbar.jsx
│   └── Navbar.css
├── context/
│   ├── AuthContext.jsx
│   └── CarritoContext.jsx
├── firebase/
│   └── config.js
├── layouts/
│   └── Layout.jsx
├── views/
│   ├── Cart.jsx
│   ├── ItemDetailContainer.jsx
│   └── ItemListContainer.jsx
├── App.jsx
└── main.jsx
