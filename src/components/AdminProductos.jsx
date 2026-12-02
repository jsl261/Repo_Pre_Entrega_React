import React, { useEffect, useState } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { Link } from 'react-router-dom';

export default function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarProductos = async () => {
    setCargando(true);
    setError(null);
    try {
      const snap = await getDocs(collection(db, 'productos'));
      const prods = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setProductos(prods);
    } catch (err) {
      console.error(err);
      setError('Error al consultar Firestore.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleEliminar = async (id, nombre) => {
    if (!window.confirm(`¿Seguro que deseas eliminar "${nombre}"?`)) return;
    try {
      await deleteDoc(doc(db, 'productos', id));
      setProductos(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      console.error(err);
      alert('No se pudo eliminar el producto.');
    }
  };

  if (cargando) return <div style={{ textAlign: 'center', padding: '40px' }}>Cargando panel... ⏳</div>;

  return (
    <div style={{ maxWidth: '1000px', margin: '30px auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Gestión de Productos</h2>
        <Link to="/agregar-producto" style={{ backgroundColor: '#059669', color: 'white', padding: '10px 16px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>
          + Nuevo Producto
        </Link>
      </div>

      {error && <div style={{ color: '#b91c1c' }}>{error}</div>}

      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
        <thead>
          <tr style={{ backgroundColor: '#fce7f3', textAlign: 'left' }}>
            <th style={{ padding: '12px' }}>Producto</th>
            <th style={{ padding: '12px' }}>Precio</th>
            <th style={{ padding: '12px' }}>Stock</th>
            <th style={{ padding: '12px' }}>Oferta</th>
            <th style={{ padding: '12px' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={{ padding: '12px' }}>{p.nombre}</td>
              <td style={{ padding: '12px' }}>${p.precio}</td>
              <td style={{ padding: '12px' }}>{p.stock}</td>
              <td style={{ padding: '12px' }}>{p.oferta ? 'Sí' : 'No'}</td>
              <td style={{ padding: '12px', display: 'flex', gap: '8px' }}>
                <Link to={`/editar-producto/${p.id}`} style={{ backgroundColor: '#3b82f6', color: 'white', padding: '6px 12px', borderRadius: '6px', textDecoration: 'none', fontSize: '0.85rem' }}>
                  Editar
                </Link>
                <button onClick={() => handleEliminar(p.id, p.nombre)} style={{ backgroundColor: '#dc2626', color: 'white', padding: '6px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}