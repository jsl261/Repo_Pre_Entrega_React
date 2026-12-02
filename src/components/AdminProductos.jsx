import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Link } from 'react-router-dom';

const formatearARS = (valor) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(valor) || 0);

export default function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [actualizandoId, setActualizandoId] = useState(null);

  const cargarProductos = async () => {
    setCargando(true);
    setError(null);
    try {
      const querySnapshot = await getDocs(collection(db, 'productos'));
      const lista = querySnapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));
      setProductos(lista);
    } catch (err) {
      console.error(err);
      setError('No se pudieron cargar los productos desde Firestore.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleToggleOferta = async (producto) => {
    setActualizandoId(producto.id);
    setError(null);
    try {
      const nuevoEstado = !Boolean(producto.oferta);
      const docRef = doc(db, 'productos', producto.id);
      await updateDoc(docRef, {
        oferta: nuevoEstado,
        ...(nuevoEstado ? {} : { precioOferta: null }),
      });

      setProductos((prev) =>
        prev.map((p) =>
          p.id === producto.id
            ? {
                ...p,
                oferta: nuevoEstado,
                ...(nuevoEstado ? {} : { precioOferta: null }),
              }
            : p
        )
      );
    } catch (err) {
      console.error(err);
      setError('No se pudo actualizar el estado de oferta.');
    } finally {
      setActualizandoId(null);
    }
  };

  const handleEliminar = async (id, nombre) => {
    const confirmar = window.confirm(`¿Seguro que querés eliminar "${nombre || 'este producto'}"?`);
    if (!confirmar) return;

    setActualizandoId(id);
    setError(null);
    try {
      await deleteDoc(doc(db, 'productos', id));
      setProductos((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      setError('Error al eliminar el producto.');
    } finally {
      setActualizandoId(null);
    }
  };

  return (
    <section style={{ maxWidth: '1100px', margin: '36px auto', padding: '0 16px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '24px',
        }}
      >
        <h2 style={{ color: '#831843', margin: 0 }}>Administrar Productos</h2>

        <Link
          to="/agregar-producto"
          style={{
            backgroundColor: '#db2777',
            color: '#fff',
            padding: '10px 16px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          + Agregar Producto
        </Link>
      </div>

      {error && (
        <div style={{ color: '#b91c1c', fontWeight: 'bold', marginBottom: '16px' }}>
          {error}
        </div>
      )}

      {cargando ? (
        <p style={{ textAlign: 'center', color: '#6b7280' }}>Cargando productos... ⏳</p>
      ) : productos.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#6b7280' }}>No hay productos cargados.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              backgroundColor: '#fff',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            }}
          >
            <thead>
              <tr style={{ backgroundColor: '#fdf2f8', color: '#831843', textAlign: 'left' }}>
                <th style={{ padding: '12px' }}>Producto</th>
                <th style={{ padding: '12px' }}>Precio</th>
                <th style={{ padding: '12px' }}>Oferta</th>
                <th style={{ padding: '12px' }}>Precio Oferta</th>
                <th style={{ padding: '12px' }}>Stock</th>
                <th style={{ padding: '12px' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => {
                const tieneOferta = Boolean(p.oferta);
                const precioOfertaValido =
                  tieneOferta &&
                  p.precioOferta !== null &&
                  p.precioOferta !== undefined &&
                  p.precioOferta !== '' &&
                  Number(p.precioOferta) > 0;

                const imgSrc = p.imagen || p.img || p.url || p.foto;

                return (
                  <tr key={p.id} style={{ borderTop: '1px solid #fce7f3' }}>
                    <td style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {imgSrc && (
                        <img
                          src={imgSrc}
                          alt={p.nombre}
                          style={{
                            width: '48px',
                            height: '48px',
                            objectFit: 'cover',
                            borderRadius: '6px',
                          }}
                        />
                      )}
                      <span style={{ fontWeight: '600', color: '#1f2937' }}>
                        {p.nombre || 'Sin nombre'}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>{formatearARS(p.precio)}</td>
                    <td style={{ padding: '12px' }}>
                      <button
                        type="button"
                        disabled={actualizandoId === p.id}
                        onClick={() => handleToggleOferta(p)}
                        style={{
                          backgroundColor: tieneOferta ? '#fdf2f8' : '#f3f4f6',
                          color: tieneOferta ? '#be185d' : '#4b5563',
                          border: tieneOferta ? '1px solid #f472b6' : '1px solid #d1d5db',
                          padding: '6px 10px',
                          borderRadius: '999px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          fontSize: '0.8rem',
                        }}
                      >
                        {tieneOferta ? '✨ En oferta' : 'No'}
                      </button>
                    </td>
                    <td style={{ padding: '12px' }}>
                      {precioOfertaValido ? formatearARS(p.precioOferta) : '—'}
                    </td>
                    <td style={{ padding: '12px' }}>{p.stock ?? 0}</td>
                    <td style={{ padding: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <Link
                        to={`/editar-producto/${p.id}`}
                        style={{
                          backgroundColor: '#831843',
                          color: '#fff',
                          padding: '6px 10px',
                          borderRadius: '6px',
                          textDecoration: 'none',
                          fontSize: '0.85rem',
                        }}
                      >
                        Editar
                      </Link>
                      <button
                        type="button"
                        disabled={actualizandoId === p.id}
                        onClick={() => handleEliminar(p.id, p.nombre)}
                        style={{
                          backgroundColor: '#dc2626',
                          color: '#fff',
                          border: 'none',
                          padding: '6px 10px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.85rem',
                        }}
                      >
                        Borrar
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}