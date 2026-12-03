import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { db } from '../firebase/config';
import { doc, getDoc } from 'firebase/firestore';

const formatearARS = (valor) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(valor) || 0);

export default function ItemDetailContainer({ handleAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cantidad, setCantidad] = useState(1);
  const [agregadoInfo, setAgregadoInfo] = useState(null);

  useEffect(() => {
    const obtenerProductoFirestore = async () => {
      setLoading(true);
      setAgregadoInfo(null);
      setCantidad(1);
      try {
        const docRef = doc(db, 'productos', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProducto({ id: docSnap.id, ...docSnap.data() });
        } else {
          setProducto(null);
        }
      } catch (error) {
        console.error('Error al cargar el detalle del producto desde Firestore:', error);
      } finally {
        setLoading(false);
      }
    };

    obtenerProductoFirestore();
  }, [id]);

  const handleIncrement = () => {
    if (producto && cantidad < (producto.stock || 10)) {
      setCantidad((prev) => prev + 1);
    }
  };

  const handleDecrement = () => {
    if (cantidad > 1) {
      setCantidad((prev) => prev - 1);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px', color: '#831843' }}>
        Cargando detalle desde la nube...
      </div>
    );
  }

  if (!producto) {
    return (
      <div style={{ textAlign: 'center', padding: '60px', color: '#6b7280' }}>
        <h2>Producto no encontrado</h2>
        <p style={{ marginTop: '12px' }}>
          El producto que buscas no existe en la base de datos o fue eliminado.
        </p>
        <button
          type="button"
          onClick={() => navigate('/productos')}
          style={{
            marginTop: '20px',
            backgroundColor: '#db2777',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Volver al Catálogo
        </button>
      </div>
    );
  }

  const imagenSrc =
    producto.img ||
    producto.imagen ||
    'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=500&q=80';

  const esOferta = Boolean(producto.oferta);
  const tienePrecioOferta =
    esOferta &&
    producto.precioOferta !== null &&
    producto.precioOferta !== undefined &&
    producto.precioOferta !== '' &&
    Number(producto.precioOferta) > 0 &&
    Number(producto.precioOferta) < Number(producto.precio);

  const precioEfectivo = tienePrecioOferta
    ? Number(producto.precioOferta)
    : Number(producto.precio) || 0;

  const handleAdd = () => {
    if (handleAddToCart) {
      handleAddToCart({
        ...producto,
        precio: precioEfectivo,
        cantidad,
      });
    }
    setAgregadoInfo({
      nombre: producto.nombre,
      cantidad,
    });
  };

  return (
    <main style={{ maxWidth: '900px', margin: '30px auto', padding: '0 16px' }}>
      <button
        type="button"
        onClick={() => navigate('/productos')}
        style={{
          background: 'none',
          border: 'none',
          color: '#db2777',
          textDecoration: 'underline',
          fontWeight: 'bold',
          cursor: 'pointer',
          fontSize: '0.95rem',
          padding: '0',
          marginBottom: '16px',
          display: 'inline-block',
        }}
      >
        &larr; Volver al Catálogo
      </button>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          backgroundColor: 'white',
          padding: '24px',
          borderRadius: '16px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          border: esOferta ? '2px solid #db2777' : '1px solid #fce7f3',
          alignItems: 'center',
        }}
      >
        {/* Imagen del producto */}
        <div
          style={{
            width: '100%',
            height: '320px',
            borderRadius: '12px',
            overflow: 'hidden',
            backgroundColor: '#f3f4f6',
            position: 'relative',
          }}
        >
          {esOferta && (
            <span
              style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                backgroundColor: '#be185d',
                color: 'white',
                padding: '4px 12px',
                borderRadius: '999px',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                zIndex: 2,
              }}
            >
              ✨ Oferta especial
            </span>
          )}
          <img
            src={imagenSrc}
            alt={producto.nombre}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Información detallada */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2
            style={{
              fontSize: '1.75rem',
              fontWeight: 'bold',
              color: '#831843',
              marginBottom: '8px',
            }}
          >
            {producto.nombre}
          </h2>

          <p
            style={{
              color: '#4b5563',
              fontSize: '0.95rem',
              lineHeight: '1.5',
              marginBottom: '16px',
            }}
          >
            {producto.descripcion}
          </p>

          <div style={{ marginBottom: '12px' }}>
            {tienePrecioOferta ? (
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                <span
                  style={{
                    color: '#9ca3af',
                    fontSize: '1.1rem',
                    textDecoration: 'line-through',
                  }}
                >
                  {formatearARS(producto.precio)}
                </span>
                <span
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: '#be185d',
                  }}
                >
                  {formatearARS(producto.precioOferta)}
                </span>
              </div>
            ) : (
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#be185d' }}>
                {formatearARS(producto.precio)}
              </div>
            )}
          </div>

          {producto.stock !== undefined && (
            <p
              style={{
                color: '#059669',
                fontSize: '0.85rem',
                marginBottom: '16px',
                fontWeight: '500',
              }}
            >
              Stock disponible: {producto.stock} unidades
            </p>
          )}

          {/* Selector de cantidad y botón */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                overflow: 'hidden',
                height: '42px',
              }}
            >
              <button
                type="button"
                onClick={handleDecrement}
                style={{
                  padding: '0 14px',
                  backgroundColor: '#f3f4f6',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  height: '100%',
                }}
              >
                -
              </button>
              <span style={{ padding: '0 14px', fontSize: '1rem', fontWeight: 'bold' }}>
                {cantidad}
              </span>
              <button
                type="button"
                onClick={handleIncrement}
                style={{
                  padding: '0 14px',
                  backgroundColor: '#f3f4f6',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  height: '100%',
                }}
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              style={{
                backgroundColor: '#db2777',
                color: 'white',
                padding: '0 20px',
                borderRadius: '8px',
                fontSize: '0.95rem',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 'bold',
                height: '42px',
                flex: 1,
              }}
            >
              Agregar al Carrito
            </button>
          </div>

          {/* Confirmación y acciones tras agregar */}
          {agregadoInfo && (
            <div
              role="status"
              style={{
                marginTop: '16px',
                padding: '14px',
                backgroundColor: '#fdf2f8',
                border: '1px solid #fbcfe8',
                borderRadius: '10px',
              }}
            >
              <p
                style={{
                  margin: '0 0 10px 0',
                  color: '#831843',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                }}
              >
                Agregaste {agregadoInfo.cantidad} unidad(es) de &ldquo;{agregadoInfo.nombre}&rdquo; al carrito.
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <Link
                  to="/productos"
                  style={{
                    backgroundColor: '#ffffff',
                    color: '#831843',
                    border: '1px solid #db2777',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    fontSize: '0.85rem',
                    textAlign: 'center',
                    flex: 1,
                  }}
                >
                  Seguir comprando
                </Link>
                <Link
                  to="/carrito"
                  style={{
                    backgroundColor: '#db2777',
                    color: '#ffffff',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    fontSize: '0.85rem',
                    textAlign: 'center',
                    flex: 1,
                  }}
                >
                  Ir al carrito
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}