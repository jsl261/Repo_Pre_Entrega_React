import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Contextos Globales
import { AuthProvider, useAuth } from './context/AuthContext';
import { CarritoProvider, useCarrito } from './context/CarritoContext';

// Layout y Vistas / Componentes
import Layout from './layouts/Layout';
import ItemListContainer from './views/ItemListContainer';
import ItemDetailContainer from './views/ItemDetailContainer';
import Cart from './views/Cart';
import About from './components/About';
import Login from './components/Login';
import AgregarProducto from './components/AgregarProducto';
import AdminProductos from './components/AdminProductos';
import GestionCupones from './components/GestionCupones';

import './App.css';

// Componente Wrapper para Proteger Rutas Privadas
function RutaProtegida({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: '#5C4033' }}>
        Verificando sesión... ⏳
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// Vista del Carrito conectada al CarritoContext
function CartConectado() {
  const { carrito, eliminarItem, vaciarCarrito, actualizarCantidad } = useCarrito();

  return (
    <Cart
      cart={carrito}
      onRemoveItem={eliminarItem}
      onClearCart={vaciarCarrito}
      onUpdateQuantity={actualizarCantidad}
    />
  );
}

// Vista de Detalle conectada al CarritoContext
function ItemDetailConectado() {
  const { agregarAlCarrito } = useCarrito();

  const handleAddToCart = (itemConCantidad) => {
    const cantidad = itemConCantidad.cantidad || 1;
    agregarAlCarrito(itemConCantidad, cantidad);
  };

  return <ItemDetailContainer handleAddToCart={handleAddToCart} />;
}

export default function App() {
  return (
    <AuthProvider>
      <CarritoProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              {/* Inicio: Productos en Oferta (filtro oferta: true) */}
              <Route
                path="/"
                element={
                  <ItemListContainer
                    soloOfertas={true}
                    titulo="Ofertas del Rincón del Crochet ✨"
                  />
                }
              />

              {/* Catálogo completo */}
              <Route
                path="/productos"
                element={
                  <ItemListContainer
                    soloOfertas={false}
                    titulo="Catálogo de Tejidos"
                  />
                }
              />

              {/* Detalle de producto */}
              <Route path="/producto/:id" element={<ItemDetailConectado />} />

              {/* Nosotros (Read de Equipo en Firestore) */}
              <Route path="/nosotros" element={<About />} />

              {/* Carrito de compras */}
              <Route path="/carrito" element={<CartConectado />} />

              {/* Login / Registro */}
              <Route path="/login" element={<Login />} />

              {/* Rutas Protegidas (requieren usuario autenticado en Firebase Auth) */}
              <Route
                path="/agregar-producto"
                element={
                  <RutaProtegida>
                    <AgregarProducto />
                  </RutaProtegida>
                }
              />
              <Route
                path="/editar-producto/:id"
                element={
                  <RutaProtegida>
                    <AgregarProducto />
                  </RutaProtegida>
                }
              />
              <Route
                path="/admin/productos"
                element={
                  <RutaProtegida>
                    <AdminProductos />
                  </RutaProtegida>
                }
              />
              <Route
                path="/admin/cupones"
                element={
                  <RutaProtegida>
                    <GestionCupones />
                  </RutaProtegida>
                }
              />

              {/* Redirección ante rutas inexistentes */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </CarritoProvider>
    </AuthProvider>
  );
}