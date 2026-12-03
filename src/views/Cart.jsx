import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { collection, getDocs, getFirestore } from 'firebase/firestore';

const IMAGEN_FALLBACK =
  'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=500&q=80';

function obtenerImagenProducto(prod) {
  if (!prod) return IMAGEN_FALLBACK;
  const candidata =
    prod.img ||
    prod.imagen ||
    prod.image ||
    prod.urlImagen ||
    prod.foto ||
    '';
  const limpia = String(candidata).trim();
  return limpia ? limpia : IMAGEN_FALLBACK;
}

function Cart({ cart = [], onRemoveItem, onClearCart, onUpdateQuantity, onCheckout }) {
  const navigate = useNavigate();
  const db = getFirestore();

  const [bonosDisponibles, setBonosDisponibles] = useState([]);
  const [bonoSeleccionado, setBonoSeleccionado] = useState(null);
  const [cargandoBonos, setCargandoBonos] = useState(false);

  useEffect(() => {
    const obtenerBonos = async () => {
      if (!cart || cart.length === 0) return;
      setCargandoBonos(true);
      try {
        const snap = await getDocs(collection(db, 'cupones'));
        const lista = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .filter((b) => Number(b.descuento ?? b.porcentaje ?? 0) > 0);
        setBonosDisponibles(lista);
      } catch (err) {
        console.error('Error al cargar bonos disponibles:', err);
      } finally {
        setCargandoBonos(false);
      }
    };

    obtenerBonos();
  }, [cart.length, db]);

  const descuentoAplicado = bonoSeleccionado
    ? Number(bonoSeleccionado.descuento ?? bonoSeleccionado.porcentaje ?? 0)
    : 0;

  const subtotalGeneral = cart.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  const montoDescuento = (subtotalGeneral * descuentoAplicado) / 100;
  const totalPrice = Math.max(0, subtotalGeneral - montoDescuento);

  const formatPrice = (valor) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(valor);
  };

  const handleUpdateQuantity = (id, newCantidad) => {
    if (newCantidad < 1) return;
    if (onUpdateQuantity) {
      onUpdateQuantity(id, newCantidad);
    }
  };

  const handleToggleBono = (bono) => {
    if (bonoSeleccionado?.id === bono.id) {
      setBonoSeleccionado(null);
    } else {
      setBonoSeleccionado(bono);
    }
  };

  const handleFinishPurchase = async () => {
    if (onCheckout) {
      await onCheckout(cart);
    } else if (onClearCart) {
      onClearCart();
      alert('¡Compra finalizada con éxito! Gracias por elegir Rincón del Crochet.');
      navigate('/');
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ padding: '60px 20px', textAlign: 'center', fontFamily: 'sans-serif', background: '#F9F6F0', minHeight: '70vh', boxSizing: 'border-box' }}>
        <h2 style={{ color: '#5C4033', fontSize: '2rem', marginBottom: '15px' }}>Tu carrito está vacío 🛒</h2>
        <p style={{ color: '#7D6658', fontSize: '1.1rem', marginBottom: '30px' }}>¡Explora nuestro catálogo y descubre hermosos tejidos hechos a mano!</p>
        <Link 
          to="/productos" 
          style={{
            background: 'linear-gradient(135deg, #D98880 0%, #C0392B 100%)',
            color: 'white',
            padding: '12px 28px',
            borderRadius: '25px',
            textDecoration: 'none',
            fontWeight: 'bold',
            display: 'inline-block'
          }}
        >
          Ver Catálogo
        </Link>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '20px 10px', 
      maxWidth: '850px', 
      margin: '0 auto', 
      fontFamily: 'sans-serif', 
      background: '#F9F6F0', 
      minHeight: '80vh',
      boxSizing: 'border-box',
      width: '100%'
    }}>
      <h2 style={{ textAlign: 'center', color: '#5C4033', fontSize: '1.8rem', marginBottom: '20px', fontWeight: '800' }}>Tu Carrito de Compras</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px', width: '100%', boxSizing: 'border-box' }}>
        {cart.map((prod) => {
          const srcImagen = obtenerImagenProducto(prod);

          return (
            <div 
              key={prod.id} 
              style={{ 
                background: '#ffffff', 
                borderRadius: '16px', 
                boxShadow: '0 4px 15px rgba(139, 90, 43, 0.06)', 
                border: '1px solid #F3EAE2',
                display: 'flex', 
                flexDirection: 'column',
                padding: '14px',
                gap: '12px',
                width: '100%',
                boxSizing: 'border-box'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'row', gap: '12px', alignItems: 'center', width: '100%' }}>
                <div style={{ width: '75px', height: '75px', borderRadius: '10px', overflow: 'hidden', flexShrink: 0, background: '#FDFBF7' }}>
                  <img
                    src={srcImagen}
                    alt={prod.nombre || 'Producto tejido'}
                    onError={(e) => {
                      if (e.currentTarget.src !== IMAGEN_FALLBACK) {
                        e.currentTarget.src = IMAGEN_FALLBACK;
                      }
                    }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                <div style={{ flexGrow: 1, minWidth: 0 }}>
                  <h3 style={{ margin: '0 0 4px 0', color: '#5C4033', fontSize: '1rem', fontWeight: '700', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {prod.nombre}
                  </h3>
                  <p style={{ color: '#7D6658', margin: '0 0 8px 0', fontSize: '0.8rem' }}>
                    Precio unitario: {formatPrice(prod.precio)}
                  </p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.8rem', color: '#7D6658', fontWeight: '600' }}>Cantidad:</span>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #E2D2C5', borderRadius: '8px', background: '#FDFBF7', overflow: 'hidden' }}>
                      <button 
                        type="button"
                        onClick={() => handleUpdateQuantity(prod.id, prod.cantidad - 1)}
                        style={{ background: 'transparent', border: 'none', padding: '6px 12px', cursor: 'pointer', color: '#5C4033', fontWeight: 'bold', fontSize: '1rem' }}
                      >
                        -
                      </button>
                      <span style={{ padding: '0 10px', fontSize: '0.9rem', fontWeight: 'bold', color: '#5C4033' }}>
                        {prod.cantidad}
                      </span>
                      <button 
                        type="button"
                        onClick={() => handleUpdateQuantity(prod.id, prod.cantidad + 1)}
                        style={{ background: 'transparent', border: 'none', padding: '6px 12px', cursor: 'pointer', color: '#5C4033', fontWeight: 'bold', fontSize: '1rem' }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #F3EAE2', paddingTop: '10px', width: '100%' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: '#7D6658' }}>Subtotal: </span>
                  <span style={{ color: '#C0392B', fontWeight: 'bold', fontSize: '1rem' }}>
                    {formatPrice(prod.precio * prod.cantidad)}
                  </span>
                </div>
                <button 
                  type="button"
                  onClick={() => onRemoveItem && onRemoveItem(prod.id)}
                  style={{ background: 'transparent', color: '#C0392B', border: '1px solid #C0392B', padding: '5px 12px', borderRadius: '12px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600' }}
                >
                  Eliminar 🗑️
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ background: '#ffffff', padding: '16px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(139, 90, 43, 0.06)', border: '1px solid #F3EAE2', display: 'flex', flexDirection: 'column', gap: '15px', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ background: '#FDFBF7', border: '1px solid #E2D2C5', borderRadius: '12px', padding: '12px' }}>
          <p style={{ margin: '0 0 10px 0', color: '#5C4033', fontWeight: '700', fontSize: '0.9rem' }}>
            🎟️ Bonos disponibles:
          </p>

          {cargandoBonos ? (
            <p style={{ margin: 0, color: '#7D6658', fontSize: '0.85rem' }}>Cargando bonos...</p>
          ) : bonosDisponibles.length === 0 ? (
            <p style={{ margin: 0, color: '#7D6658', fontSize: '0.85rem' }}>No hay bonos activos en este momento.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {bonosDisponibles.map((bono) => {
                const porcentaje = Number(bono.descuento ?? bono.porcentaje ?? 0);
                const estaActivo = bonoSeleccionado?.id === bono.id;

                return (
                  <div
                    key={bono.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: estaActivo ? '#FFF5F4' : '#ffffff',
                      border: estaActivo ? '1px solid #C0392B' : '1px solid #F3EAE2'
                    }}
                  >
                    <div>
                      <strong style={{ color: '#5C4033', fontSize: '0.95rem' }}>{bono.codigo}</strong>
                      <span style={{ marginLeft: '10px', color: '#C0392B', fontWeight: '700', fontSize: '0.85rem' }}>
                        -{porcentaje}% OFF
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleBono(bono)}
                      style={{
                        background: estaActivo
                          ? '#FDFBF7'
                          : 'linear-gradient(135deg, #D98880 0%, #C0392B 100%)',
                        color: estaActivo ? '#C0392B' : 'white',
                        border: estaActivo ? '1px solid #C0392B' : 'none',
                        padding: '7px 14px',
                        borderRadius: '10px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        fontSize: '0.8rem'
                      }}
                    >
                      {estaActivo ? 'Quitar bono' : 'Aplicar'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div style={{ textAlign: 'center', borderBottom: '1px solid #F3EAE2', paddingBottom: '12px', width: '100%' }}>
          {descuentoAplicado > 0 && bonoSeleccionado && (
            <p style={{ margin: '0 0 6px 0', color: '#059669', fontSize: '0.9rem', fontWeight: '600' }}>
              Bono <strong>{bonoSeleccionado.codigo}</strong> (-{descuentoAplicado}%):{' '}
              <span style={{ color: '#7D6658', textDecoration: 'line-through', marginLeft: '4px' }}>
                {formatPrice(subtotalGeneral)}
              </span>
            </p>
          )}
          <h3 style={{ margin: '0 0 4px 0', color: '#5C4033', fontSize: '1.1rem' }}>Total a Pagar:</h3>
          <p style={{ color: '#C0392B', fontSize: '1.6rem', fontWeight: 'bold', margin: '0' }}>{formatPrice(totalPrice)}</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
          <button 
            type="button"
            onClick={onClearCart}
            style={{ background: '#FDFBF7', color: '#7D6658', border: '1px solid #E2D2C5', padding: '12px', borderRadius: '25px', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.9rem', width: '100%' }}
          >
            Vaciar Carrito
          </button>
          
          <button 
            type="button"
            onClick={handleFinishPurchase}
            style={{ background: 'linear-gradient(135deg, #D98880 0%, #C0392B 100%)', color: 'white', padding: '12px', borderRadius: '25px', border: 'none', fontWeight: 'bold', cursor: 'pointer', fontSize: '0.9rem', width: '100%' }}
          >
            Finalizar Compra ✨
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;