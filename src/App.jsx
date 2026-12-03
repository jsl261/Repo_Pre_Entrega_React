import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { doc, getDoc, writeBatch, getFirestore } from 'firebase/firestore';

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

// Correos autorizados como administradores
const ADMIN_EMAILS = [
  'jael.guerra@gmail.com',
  'indira@rincondelcrochet.com',
];

function esUsuarioAdmin(user) {
  if (!user) return false;
  if (user.role === 'admin' || user.rol === 'admin') return true;
  const email = (user.email || '').trim().toLowerCase();
  return ADMIN_EMAILS.includes(email);
}

// Componente Wrapper para Proteger Rutas Administrativas
function RutaAdmin({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: '#5C4033' }}>
        Verificando sesión... ⏳
      </div>
    );
  }

  if (!esUsuarioAdmin(user)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

// Vista del Carrito conectada al CarritoContext y Firestore
function CartConectado() {
  const { carrito, eliminarItem, vaciarCarrito, actualizarCantidad } = useCarrito();
  const navigate = useNavigate();
  const db = getFirestore();

  const handleCheckout = async (itemsComprados) => {
    try {
      const batch = writeBatch(db);

      for (const item of itemsComprados) {
        const prodRef = doc(db, 'productos', item.id);
        const snap = await getDoc(prodRef);

        if (snap.exists()) {
          const data = snap.data();
          const stockActual = typeof data.stock === 'number' ? data.stock : (item.stock ?? 0);
          const nuevoStock = Math.max(0, stockActual - item.cantidad);
          batch.update(prodRef, { stock: nuevoStock });
        }
      }

      await batch.commit();
      vaciarCarrito();
      alert('¡Compra finalizada con éxito! El stock ha sido actualizado. Gracias por elegir Rincón del Crochet. ✨');
      navigate('/');
    } catch (error) {
      console.error('Error al descontar el stock en la compra:', error);
      alert('Hubo un problema al actualizar el stock. Intenta nuevamente.');
    }
  };

  return (
    <Cart
      cart={carrito}
      onRemoveItem={eliminarItem}
      onClearCart={vaciarCarrito}
      onUpdateQuantity={actualizarCantidad}
      onCheckout={handleCheckout}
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

              {/* Rutas Administrativas */}
              <Route
                path="/agregar-producto"
                element={
                  <RutaAdmin>
                    <AgregarProducto />
                  </RutaAdmin>
                }
              />
              <Route
                path="/editar-producto/:id"
                element={
                  <RutaAdmin>
                    <AgregarProducto />
                  </RutaAdmin>
                }
              />
              <Route
                path="/admin/productos"
                element={
                  <RutaAdmin>
                    <AdminProductos />
                  </RutaAdmin>
                }
              />
              <Route
                path="/admin/cupones"
                element={
                  <RutaAdmin>
                    <GestionCupones />
                  </RutaAdmin>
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