import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { useNavigate, useParams } from 'react-router-dom';
import './AgregarProducto.css';

const IMAGEN_POR_DEFECTO =
  'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=500&q=80';

const IMGBB_API_KEY = import.meta.env.VITE_IMGBB_API_KEY || '';

export default function AgregarProducto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    nombre: '',
    precio: '',
    stock: '',
    descripcion: '',
    imagen: '',
    oferta: false,
    precioOferta: ''
  });

  const [cargando, setCargando] = useState(false);
  const [subiendoImagen, setSubiendoImagen] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      const cargarProducto = async () => {
        try {
          const docRef = doc(db, 'productos', id);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setForm({
              nombre: data.nombre || '',
              precio: data.precio ?? '',
              stock: data.stock ?? '',
              descripcion: data.descripcion || '',
              imagen: data.imagen || data.img || '',
              oferta: Boolean(data.oferta),
              precioOferta: data.precioOferta ?? ''
            });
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
    setForm((prev) => {
      const updated = {
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      };
      if (name === 'oferta' && !checked) {
        updated.precioOferta = '';
      }
      return updated;
    });
  };

  const handleAbrirSelectorArchivo = () => {
    if (!subiendoImagen && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleSubirImagenImgBB = async (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    setError(null);

    if (!archivo.type.startsWith('image/')) {
      e.target.value = '';
      return setError('Seleccioná un archivo de imagen válido (JPG, PNG, WEBP, etc.).');
    }

    if (!IMGBB_API_KEY) {
      e.target.value = '';
      return setError('Falta configurar VITE_IMGBB_API_KEY en el archivo .env.');
    }

    setSubiendoImagen(true);
    try {
      const body = new FormData();
      body.append('image', archivo);

      const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
        method: 'POST',
        body
      });
      const data = await res.json();

      if (!res.ok || !data?.success || !data?.data?.url) {
        throw new Error(data?.error?.message || 'Error al subir la imagen a ImgBB.');
      }

      setForm((prev) => ({
        ...prev,
        imagen: data.data.url
      }));
    } catch (err) {
      console.error(err);
      setError(err.message || 'No se pudo subir la imagen a ImgBB.');
    } finally {
      setSubiendoImagen(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const precioNum = Number(form.precio);
    const stockNum = Number(form.stock);
    const precioOfertaNum = form.precioOferta !== '' ? Number(form.precioOferta) : null;

    if (!form.nombre.trim()) {
      return setError('El nombre del producto es obligatorio.');
    }
    if (isNaN(precioNum) || precioNum <= 0) {
      return setError('El precio debe ser un número mayor a 0.');
    }
    if (isNaN(stockNum) || stockNum < 0) {
      return setError('El stock debe ser 0 o superior.');
    }
    if (form.oferta && precioOfertaNum !== null) {
      if (isNaN(precioOfertaNum) || precioOfertaNum <= 0) {
        return setError('El precio de oferta debe ser un número mayor a 0.');
      }
      if (precioOfertaNum >= precioNum) {
        return setError('El precio de oferta debe ser menor al precio regular.');
      }
    }

    setCargando(true);
    try {
      const productoData = {
        nombre: form.nombre.trim(),
        precio: precioNum,
        stock: stockNum,
        descripcion: form.descripcion.trim(),
        imagen: form.imagen.trim() || IMAGEN_POR_DEFECTO,
        oferta: Boolean(form.oferta),
        precioOferta: form.oferta ? precioOfertaNum : null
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
    <main className="agregar-producto-main">
      <div className="agregar-producto-content">
        <div className="form-card-box">
          <h2 style={{ color: '#831843', marginBottom: '20px', marginTop: 0 }}>
            {id ? 'Editar Producto' : 'Agregar Nuevo Producto'}
          </h2>

          {error && (
            <div style={{ color: '#b91c1c', marginBottom: '16px', fontWeight: 'bold' }}>
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <div className="form-group-item">
              <label htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-item">
              <label htmlFor="precio">Precio regular ($)</label>
              <input
                id="precio"
                type="number"
                name="precio"
                value={form.precio}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-item">
              <label htmlFor="stock">Stock</label>
              <input
                id="stock"
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group-item">
              <label htmlFor="imagen">URL o Ruta de Imagen</label>
              <input
                id="imagen"
                type="text"
                name="imagen"
                placeholder="Ej: https://i.ibb.co/... o elegí una foto desde tu PC"
                value={form.imagen}
                onChange={handleChange}
              />

              <div
                style={{
                  marginTop: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  padding: '10px',
                  borderRadius: '8px',
                  backgroundColor: '#fdf2f8',
                  border: '1px dashed #db2777'
                }}
              >
                <button
                  type="button"
                  disabled={subiendoImagen}
                  onClick={handleAbrirSelectorArchivo}
                  style={{
                    backgroundColor: '#be185d',
                    color: '#ffffff',
                    border: 'none',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    fontWeight: 'bold',
                    cursor: subiendoImagen ? 'wait' : 'pointer',
                    alignSelf: 'flex-start'
                  }}
                >
                  {subiendoImagen ? 'Subiendo a ImgBB... ⏳' : '📁 Buscar imagen en mi PC (ImgBB)'}
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  disabled={subiendoImagen}
                  onChange={handleSubirImagenImgBB}
                  style={{
                    display: 'block',
                    width: '100%',
                    fontSize: '0.85rem',
                    color: '#4b5563',
                    cursor: 'pointer'
                  }}
                />
              </div>

              {(form.imagen.trim() || form.oferta) && (
                <img
                  src={form.imagen.trim() || IMAGEN_POR_DEFECTO}
                  alt="Vista previa"
                  style={{
                    width: '100%',
                    maxHeight: '180px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginTop: '8px',
                    border: '1px solid #fbcfe8'
                  }}
                />
              )}
            </div>

            <div className="form-group-item">
              <label htmlFor="descripcion">Descripción</label>
              <textarea
                id="descripcion"
                name="descripcion"
                value={form.descripcion}
                onChange={handleChange}
                style={{ minHeight: '80px' }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#fdf2f8',
                padding: '10px 12px',
                borderRadius: '8px',
                border: '1px solid #fbcfe8'
              }}
            >
              <input
                type="checkbox"
                name="oferta"
                id="oferta"
                checked={form.oferta}
                onChange={handleChange}
              />
              <label
                htmlFor="oferta"
                style={{ fontWeight: 'bold', color: '#831843', cursor: 'pointer' }}
              >
                Marcar como oferta especial ✨
              </label>
            </div>

            {form.oferta && (
              <div className="form-group-item">
                <label htmlFor="precioOferta">Precio de oferta ($) — opcional</label>
                <input
                  id="precioOferta"
                  type="number"
                  name="precioOferta"
                  placeholder="Dejá vacío para usar el precio regular con etiqueta de oferta"
                  value={form.precioOferta}
                  onChange={handleChange}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={cargando || subiendoImagen}
              className="btn-guardar-prod"
            >
              {cargando
                ? 'Guardando... ⏳'
                : id
                ? 'Actualizar Producto'
                : 'Crear Producto'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}