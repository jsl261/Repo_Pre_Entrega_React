import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { useNavigate, useParams } from 'react-router-dom';

export default function AgregarProducto() {
  const { id } = useParams(); // Si hay id, es edición
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: '',
    precio: '',
    stock: '',
    descripcion: '',
    imagen: '',
    oferta: false
  });

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      const cargarProducto = async () => {
        try {
          const docRef = doc(db, 'productos', id);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setForm(docSnap.data());
          }
        } catch (err) {
          console.error(err);
          setError('Error al cargar datos del producto.');
        }
      };
      cargarProducto();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Validaciones requeridas
    if (!form.nombre.trim()) {
      return setError('El nombre del producto es obligatorio.');
    }
    if (Number(form.precio) <= 0) {
      return setError('El precio debe ser un número mayor a 0.');
    }
    if (Number(form.stock) < 0) {
      return setError('El stock debe ser 0 o superior.');
    }

    setCargando(true);
    try {
      const productoData = {
        ...form,
        precio: Number(form.precio),
        stock: Number(form.stock),
        oferta: Boolean(form.oferta),
        imagen: form.imagen || 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=500&q=80'
      };

      if (id) {
        await updateDoc(doc(db, 'productos', id), productoData);
      } else {
        await addDoc(collection(db, 'productos'), productoData);
      }

      navigate('/admin/productos');
    } catch (err) {
      console.error(err);
      setError('Error al guardar el producto en Firestore.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', padding: '24px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #fce7f3' }}>
      <h2 style={{ color: '#831843', marginBottom: '20px' }}>{id ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h2>

      {error && <div style={{ color: '#b91c1c', marginBottom: '16px' }}>{error}</div>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Nombre</label>
          <input type="text" name="nombre" value={form.nombre} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Precio ($)</label>
          <input type="number" name="precio" value={form.precio} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Stock</label>
          <input type="number" name="stock" value={form.stock} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 'bold' }}>URL o Ruta de Imagen</label>
          <input type="text" name="imagen" placeholder="Ej: http://.../foto.webp o ../../images/foto.jpeg" value={form.imagen} onChange={handleChange} style={{ width: '100%', padding: '8px' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 'bold' }}>Descripción</label>
          <textarea name="descripcion" value={form.descripcion} onChange={handleChange} style={{ width: '100%', padding: '8px', minHeight: '80px' }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input type="checkbox" name="oferta" id="oferta" checked={form.oferta} onChange={handleChange} />
          <label htmlFor="oferta">¿Producto en Oferta?</label>
        </div>

        <button type="submit" disabled={cargando} style={{ backgroundColor: '#db2777', color: 'white', padding: '12px', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
          {cargando ? 'Guardando... ⏳' : id ? 'Actualizar Producto' : 'Crear Producto'}
        </button>
      </form>
    </div>
  );
}