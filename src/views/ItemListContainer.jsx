import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs, query, where } from 'firebase/firestore';
import Item from '../components/Item';

export default function ItemListContainer({
  soloOfertas = false,
  titulo = 'Catálogo de Tejidos',
}) {
  const [listaProductos, setListaProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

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
        const productosNube = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setListaProductos(productosNube);
      } catch (err) {
        console.error('Error al obtener productos de Firestore:', err);
        setError('No se pudieron cargar los productos desde Firestore.');
      } finally {
        setCargando(false);
      }
    };

    obtenerProductosNube();
  }, [soloOfertas]);

  return (
    <section style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 16px' }}>
      <h2
        style={{
          textAlign: 'center',
          color: '#831843',
          marginBottom: '32px',
        }}
      >
        {titulo}
      </h2>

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
          <h3>
            {soloOfertas
              ? 'Aún no hay productos en oferta disponibles'
              : 'Aún no hay productos en el catálogo'}
          </h3>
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