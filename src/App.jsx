import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, Link } from 'react-router-dom';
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

function ItemDetailConectado() {
  const { agregarAlCarrito } = useCarrito();
  const [productoAgregado, setProductoAgregado] = useState(null);

  const handleAddToCart = (itemConCantidad) => {
    const cantidad = itemConCantidad.cantidad || 1;
    agregarAlCarrito(itemConCantidad, cantidad);
    setProductoAgregado({
      nombre: itemConCantidad.nombre || itemConCantidad.titulo || 'Producto',
      cantidad,
    });
  };

  return (
    <div>
      {productoAgregado && (
        <div
          role="status"
          style={{
            maxWidth: '900px',
            margin: '20px auto 0',
            padding: '16px 20px',
            backgroundColor: '#FDFBF7',
            border: '1px solid #E2D2C5',
            borderRadius: '14px',
            boxShadow: '0 4px 14px rgba(92, 64, 51, 0.08)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <p style={{ margin: 0, color: '#5C4033', fontWeight: '600', fontSize: '0.95rem' }}>
            ✅ Agregaste <strong>{productoAgregado.nombre}</strong> (x{productoAgregado.cantidad}) al carrito.
          </p>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link
              to="/productos"
              style={{
                backgroundColor: '#ffffff',
                color: '#5C4033',
                border: '1px solid #E2D2C5',
                padding: '8px 16px',
                borderRadius: '20px',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '0.85rem',
              }}
            >
              Seguir comprando
            </Link>

            <Link
              to="/carrito"
              style={{
                background: 'linear-gradient(135deg, #D98880 0%, #C0392B 100%)',
                color: '#ffffff',
                padding: '8px 18px',
                borderRadius: '20px',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '0.85rem',
              }}
            >
              Ir al carrito 🛒
            </Link>
          </div>
        </div>
      )}

      <ItemDetailContainer handleAddToCart={handleAddToCart} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CarritoProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route
                path="/"
                element={
                  <ItemListContainer
                    soloOfertas={true}
                    titulo="Ofertas del Rincón del Crochet ✨"
                  />
                }
              />

              <Route
                path="/productos"
                element={
                  <ItemListContainer
                    soloOfertas={false}
                    titulo="Catálogo de Tejidos"
                  />
                }
              />

              <Route path="/producto/:id" element={<ItemDetailConectado />} />

              <Route path="/nosotros" element={<About />} />

              <Route path="/carrito" element={<CartConectado />} />

              <Route path="/login" element={<Login />} />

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

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </CarritoProvider>
    </AuthProvider>
  );
}