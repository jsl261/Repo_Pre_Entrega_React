import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { db } from '../firebase/config';
import { collection, getDocs, query, where } from 'firebase/firestore';
import Item from '../components/Item';

function normalizarTexto(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export default function ItemListContainer({
  soloOfertas = false,
  titulo = 'Catálogo de Tejidos',
}) {
  const [listaProductos, setListaProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const terminoBusqueda = searchParams.get('q') || '';
  const qNormalizado = normalizarTexto(terminoBusqueda);

  useEffect(() => {
    const obtenerProductosNube = async () => {
      setCargando(true);
      setError(null);
      try {
        const productosRef = collection(db, 'productos');
        const consulta = soloOfertas
          ? query(productosRef, where('oferta', '==', true))
          : productosRef;

        const querySnapshot = await getDocs(consulta);
        let productosNube = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        if (qNormalizado) {
          productosNube = productosNube.filter((prod) => {
            const nombre = normalizarTexto(prod.nombre ?? prod.titulo ?? '');
            const descripcion = normalizarTexto(
              prod.descripcion ?? prod.detalle ?? prod.subtitulo ?? ''
            );
            return nombre.includes(qNormalizado) || descripcion.includes(qNormalizado);
          });
        }

        setListaProductos(productosNube);
      } catch (err) {
        console.error('Error al obtener productos de Firestore:', err);
        setError('No se pudieron cargar los productos desde Firestore.');
      } finally {
        setCargando(false);
      }
    };

    obtenerProductosNube();
  }, [soloOfertas, qNormalizado]);

  const limpiarBusqueda = () => {
    setSearchParams({});
  };

  return (
    <section style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 16px' }}>
      <h2
        style={{
          textAlign: 'center',
          color: '#831843',
          marginBottom: qNormalizado ? '16px' : '32px',
        }}
      >
        {qNormalizado
          ? `Resultados para "${terminoBusqueda.trim()}"`
          : titulo}
      </h2>

      {qNormalizado && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
          <button
            type="button"
            onClick={limpiarBusqueda}
            style={{
              background: '#FDFBF7',
              color: '#831843',
              border: '1px solid #E2D2C5',
              padding: '6px 14px',
              borderRadius: '16px',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: '600',
            }}
          >
            Limpiar búsqueda ✕
          </button>
        </div>
      )}

      {cargando ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
          <h3>Cargando catálogo desde la nube... ⏳</h3>
        </div>
      ) : error ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#b91c1c' }}>
          <h3>{error}</h3>
        </div>
      ) : listaProductos.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
          <h3 style={{ marginBottom: '12px' }}>
            {qNormalizado
              ? `No se encontraron productos que coincidan con "${terminoBusqueda.trim()}"`
              : soloOfertas
                ? 'Aún no hay productos en oferta disponibles'
                : 'Aún no hay productos en el catálogo'}
          </h3>
          {qNormalizado && (
            <Link
              to="/productos"
              onClick={limpiarBusqueda}
              style={{
                color: '#831843',
                fontWeight: 'bold',
                textDecoration: 'underline',
              }}
            >
              Ver todo el catálogo
            </Link>
          )}
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 320px))',
            justifyContent: 'center',
            gap: '16px',
          }}
        >
          {listaProductos.map((prod) => (
            <Item key={prod.id} producto={prod} />
          ))}
        </div>
      )}
    </section>
  );
}