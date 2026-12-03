import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';

export default function GestionCupones() {
  const [cupones, setCupones] = useState([]);
  const [codigo, setCodigo] = useState('');
  const [descuento, setDescuento] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Read: Cargar cupones desde Firestore
  const cargarCupones = async () => {
    setCargando(true);
    setError(null);
    try {
      const snap = await getDocs(collection(db, 'cupones'));
      const docs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setCupones(docs);
    } catch (err) {
      console.error(err);
      setError('Error al obtener los cupones de Firestore.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarCupones();
  }, []);

  // Create: Agregar un nuevo cupón
  const handleCrearCupon = async (e) => {
    e.preventDefault();
    if (!codigo.trim() || Number(descuento) <= 0) {
      return alert('Ingresa un código válido y un porcentaje de descuento mayor a 0.');
    }

    try {
      const nuevoCupon = {
        codigo: codigo.trim().toUpperCase(),
        descuento: Number(descuento),
        creadoEn: new Date()
      };
      const docRef = await addDoc(collection(db, 'cupones'), nuevoCupon);
      setCupones(prev => [...prev, { id: docRef.id, ...nuevoCupon }]);
      setCodigo('');
      setDescuento('');
      alert('¡Cupón creado con éxito!');
    } catch (err) {
      console.error(err);
      alert('No se pudo guardar el cupón.');
    }
  };

  // Delete: Eliminar un cupón existente
  const handleEliminarCupon = async (id, codigoCupon) => {
    if (!window.confirm(`¿Seguro que deseas eliminar el cupón "${codigoCupon}"?`)) return;

    try {
      await deleteDoc(doc(db, 'cupones', id));
      setCupones(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      console.error(err);
      alert('Error al eliminar el cupón.');
    }
  };

  return (
    <div style={{ maxWidth: '650px', margin: '30px auto', padding: '24px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #E2D2C5' }}>
      <h2 style={{ color: '#5C4033', textAlign: 'center', marginBottom: '20px' }}>Gestión de Cupones 🎟️</h2>

      {/* Formulario de Creación (Create) */}
      <form onSubmit={handleCrearCupon} style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        
        {/* Campo Código con Tooltip y Helper Text */}
        <div style={{ flex: '1 1 180px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <input
            type="text"
            placeholder="Código (ej: PROMO10)"
            title="Ingresa el nombre o texto del cupón que usará el cliente"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            style={{ padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db', width: '100%', boxSizing: 'border-box' }}
          />
          <span style={{ fontSize: '0.75rem', color: '#7D6658', paddingLeft: '2px' }}>
            💡 Código promocional
          </span>
        </div>

        {/* Campo Porcentaje con Tooltip y Helper Text */}
        <div style={{ flex: '1 1 120px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <input
            type="number"
            placeholder="% Descuento (ej: 15)"
            title="Ingresa el número del porcentaje de descuento (mayor a 0)"
            value={descuento}
            onChange={(e) => setDescuento(e.target.value)}
            style={{ padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db', width: '100%', boxSizing: 'border-box' }}
          />
          <span style={{ fontSize: '0.75rem', color: '#7D6658', paddingLeft: '2px' }}>
            💡 Porcentaje de 1 a 100
          </span>
        </div>

        <button
          type="submit"
          style={{ backgroundColor: '#059669', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', height: '42px' }}
        >
          Crear Cupón
        </button>
      </form>

      {/* Listado de Cupones con Eliminación (Delete) */}
      {cargando ? (
        <p style={{ textAlign: 'center', color: '#7D6658' }}>Cargando cupones... ⏳</p>
      ) : error ? (
        <p style={{ textAlign: 'center', color: '#b91c1c' }}>{error}</p>
      ) : cupones.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#7D6658' }}>No hay cupones activos creados.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {cupones.map((c) => (
            <div
              key={c.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 16px',
                backgroundColor: '#FDFBF7',
                border: '1px solid #E2D2C5',
                borderRadius: '8px'
              }}
            >
              <div>
                <strong style={{ color: '#5C4033', fontSize: '1.1rem' }}>{c.codigo}</strong>
                <span style={{ marginLeft: '12px', color: '#C0392B', fontWeight: '600' }}>-{c.descuento}% OFF</span>
              </div>
              <button
                onClick={() => handleEliminarCupon(c.id, c.codigo)}
                style={{ backgroundColor: '#dc2626', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.85rem' }}
              >
                Eliminar 🗑️
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}