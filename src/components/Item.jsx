import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const formatearARS = (valor) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(valor) || 0);

export default function Item({ producto }) {
  const [modalAbierto, setModalAbierto] = useState(false);

  const imagenSrc =
    producto.img ||
    producto.imagen ||
    producto.url ||
    producto.foto ||
    'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=500&q=80';

  const esOferta = Boolean(producto.oferta);
  const tienePrecioOferta =
    esOferta &&
    producto.precioOferta !== null &&
    producto.precioOferta !== undefined &&
    producto.precioOferta !== '' &&
    Number(producto.precioOferta) > 0 &&
    Number(producto.precioOferta) < Number(producto.precio);

  const precioRegularFormateado = formatearARS(producto.precio);
  const precioOfertaFormateado = tienePrecioOferta
    ? formatearARS(producto.precioOferta)
    : null;

  return (
    <>
      <div
        style={{
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 14px rgba(131, 24, 67, 0.08)',
          overflow: 'hidden',
          border: esOferta ? '2px solid #db2777' : '1px solid #fce7f3',
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          maxWidth: '320px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        {/* Contenedor de la Imagen */}
        <div
          onClick={() => setModalAbierto(true)}
          title="Haz clic para ver la imagen ampliada"
          style={{
            width: '100%',
            height: '210px',
            overflow: 'hidden',
            backgroundColor: '#fffaf0',
            cursor: 'zoom-in',
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {esOferta && (
            <span
              style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                backgroundColor: '#be185d',
                color: 'white',
                padding: '4px 10px',
                borderRadius: '999px',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                zIndex: 2,
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
              }}
            >
              ✨ Oferta especial
            </span>
          )}

          <img
            src={imagenSrc}
            alt={producto.nombre || 'Producto a crochet'}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
            }}
            onError={(e) => {
              e.currentTarget.src =
                'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=500&q=80';
            }}
          />

          <div
            style={{
              position: 'absolute',
              bottom: '8px',
              right: '8px',
              background: 'rgba(0, 0, 0, 0.65)',
              color: 'white',
              padding: '3px 8px',
              borderRadius: '6px',
              fontSize: '0.72rem',
              pointerEvents: 'none',
              backdropFilter: 'blur(2px)',
            }}
          >
            🔍 Ampliar
          </div>
        </div>

        {/* Detalles del producto */}
        <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          <h3
            style={{
              fontWeight: 'bold',
              fontSize: '1.1rem',
              color: '#831843',
              marginBottom: '6px',
              marginTop: 0,
              textAlign: 'center',
            }}
          >
            {producto.nombre || 'Sin nombre'}
          </h3>

          <p
            style={{
              color: '#6b7280',
              fontSize: '0.85rem',
              marginBottom: '16px',
              flexGrow: 1,
              lineHeight: '1.4',
              textAlign: 'center',
            }}
          >
            {producto.descripcion || 'Sin descripción disponible.'}
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 'auto',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {tienePrecioOferta ? (
                <>
                  <span
                    style={{
                      color: '#9ca3af',
                      fontSize: '0.8rem',
                      textDecoration: 'line-through',
                    }}
                  >
                    {precioRegularFormateado}
                  </span>
                  <span
                    style={{
                      color: '#be185d',
                      fontWeight: 'bold',
                      fontSize: '1.15rem',
                    }}
                  >
                    {precioOfertaFormateado}
                  </span>
                </>
              ) : (
                <span
                  style={{
                    color: '#be185d',
                    fontWeight: 'bold',
                    fontSize: '1.1rem',
                  }}
                >
                  {precioRegularFormateado}
                </span>
              )}
            </div>

            <Link
              to={`/producto/${producto.id}`}
              style={{
                backgroundColor: '#db2777',
                color: 'white',
                padding: '8px 14px',
                borderRadius: '8px',
                fontSize: '0.85rem',
                textDecoration: 'none',
                display: 'inline-block',
                fontWeight: 'bold',
              }}
            >
              Ver Detalle
            </Link>
          </div>
        </div>
      </div>

      {/* Modal de Zoom */}
      {modalAbierto && (
        <div
          onClick={() => setModalAbierto(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              backgroundColor: 'white',
              borderRadius: '16px',
              overflow: 'hidden',
              maxWidth: '90vw',
              maxHeight: '90vh',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <button
              type="button"
              onClick={() => setModalAbierto(false)}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: '#831843',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                fontSize: '1.25rem',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 10,
              }}
            >
              &times;
            </button>

            <div
              style={{
                padding: '16px',
                backgroundColor: '#fdf2f8',
                borderBottom: '1px solid #fce7f3',
              }}
            >
              <h4 style={{ margin: 0, color: '#831843', fontSize: '1.2rem', fontWeight: 'bold' }}>
                {producto.nombre}
              </h4>
            </div>

            <div
              style={{
                padding: '16px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'auto',
                backgroundColor: '#111827',
              }}
            >
              <img
                src={imagenSrc}
                alt={producto.nombre}
                style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}