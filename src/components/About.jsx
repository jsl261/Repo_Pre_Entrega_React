import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs } from 'firebase/firestore';

function About() {
  const [equipo, setEquipo] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerEquipo = async () => {
      setCargando(true);
      setError(null);
      try {
        const querySnapshot = await getDocs(collection(db, 'equipo'));
        const miembros = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setEquipo(miembros);
      } catch (err) {
        console.error('Error al cargar el equipo desde Firestore:', err);
        setError('No se pudo cargar el equipo en este momento.');
      } finally {
        setCargando(false);
      }
    };

    obtenerEquipo();
  }, []);

  // Configuración del mailto con plantilla predefinida
  const correoDestino = "contacto@rincondelcrochet.com";
  const asunto = encodeURIComponent("Solicitud de Presupuesto - Rincón del Crochet");
  const mensaje = encodeURIComponent(
    "¡Hola! Me gustaría solicitar un presupuesto personalizado para el siguiente producto teñido/tejido:\n\n" +
    "- Producto o Idea:\n" +
    "- Medidas / Tamaño aproximado:\n" +
    "- Colores preferidos:\n\n" +
    "¡Muchas gracias!"
  );

  const mailtoUrl = `mailto:${correoDestino}?subject=${asunto}&body=${mensaje}`;

  return (
    <div
      style={{
        background: '#FDFBF7',
        minHeight: '80vh',
        padding: '60px 20px',
        fontFamily: 'sans-serif',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '920px',
          margin: '0 auto',
          background: '#FFFFFF',
          padding: '48px 32px',
          borderRadius: '24px',
          boxShadow: '0 10px 30px rgba(139, 90, 43, 0.05)',
        }}
      >
        <h2
          style={{
            color: '#5C4033',
            fontSize: '2.5rem',
            fontWeight: '800',
            marginBottom: '20px',
          }}
        >
          Sobre Nosotros 🧶
        </h2>

        <p
          style={{
            color: '#7D6658',
            fontSize: '1.15rem',
            lineHeight: '1.8',
            marginBottom: '40px',
            fontWeight: '400',
          }}
        >
          En el <strong>Rincón del Crochet</strong>, somos un grupo de mujeres y
          hombres unidos por una misma pasión: el arte de tejer a mano. Cada
          puntada refleja nuestro amor por lo artesanal, la dedicación y el
          cuidado por los detalles.
        </p>

        {/* Read de Equipo desde Firestore */}
        <section style={{ marginBottom: '48px' }}>
          <h3
            style={{
              color: '#5C4033',
              fontSize: '1.6rem',
              fontWeight: '700',
              marginBottom: '24px',
            }}
          >
            Nuestro Equipo
          </h3>

          {cargando ? (
            <p style={{ color: '#7D6658', padding: '20px' }}>
              Cargando equipo desde Firestore... ⏳
            </p>
          ) : error ? (
            <p style={{ color: '#C0392B', padding: '20px' }}>{error}</p>
          ) : equipo.length === 0 ? (
            <p style={{ color: '#7D6658', padding: '20px' }}>
              Pronto conocerás a quienes forman parte de nuestro taller.
            </p>
          ) : (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '20px',
              }}
            >
              {equipo.map((integrante) => (
                <article
                  key={integrante.id}
                  style={{
                    flex: '1 1 240px',
                    maxWidth: '270px',
                    background: '#FDFBF7',
                    border: '1px solid #E2D2C5',
                    borderRadius: '16px',
                    padding: '20px',
                    boxShadow: '0 4px 12px rgba(139, 90, 43, 0.05)',
                  }}
                >
                  {integrante.foto && (
                    <img
                      src={integrante.foto}
                      alt={integrante.nombre || 'Integrante del equipo'}
                      style={{
                        width: '88px',
                        height: '88px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        margin: '0 auto 12px auto',
                        display: 'block',
                        border: '2px solid #E2D2C5',
                      }}
                    />
                  )}
                  <h4
                    style={{
                      color: '#5C4033',
                      fontSize: '1.15rem',
                      margin: '0 0 6px 0',
                    }}
                  >
                    {integrante.nombre}
                  </h4>
                  {integrante.rol && (
                    <p
                      style={{
                        color: '#C0392B',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        margin: '0 0 8px 0',
                      }}
                    >
                      {integrante.rol}
                    </p>
                  )}
                  {integrante.bio && (
                    <p
                      style={{
                        color: '#7D6658',
                        fontSize: '0.9rem',
                        lineHeight: '1.5',
                        margin: 0,
                      }}
                    >
                      {integrante.bio}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Sección destacada de pedidos personalizados */}
        <div
          style={{
            background: '#F9F6F0',
            padding: '40px',
            borderRadius: '16px',
            border: '1px solid #E2D2C5',
            marginTop: '30px',
          }}
        >
          <h3
            style={{
              color: '#C0392B',
              fontSize: '1.6rem',
              fontWeight: '700',
              marginBottom: '20px',
            }}
          >
            ✨ Hacemos realidad tus ideas
          </h3>

          <p
            style={{
              color: '#5C4033',
              fontSize: '1.1rem',
              lineHeight: '1.6',
              fontWeight: '600',
            }}
          >
            ¿Tienes un diseño en mente, un amigurumi especial que te gustaría
            regalar o necesitas una prenda adaptada a tus medidas y colores
            preferidos?
          </p>

          <p
            style={{
              color: '#7D6658',
              fontSize: '1.1rem',
              lineHeight: '1.6',
              marginBottom: '30px',
            }}
          >
            Tomamos encargos y pedidos totalmente personalizados para que tengas
            exactamente lo que imaginas. ¡Contáctanos y tejámoslo juntos!
          </p>

          <a
            href={mailtoUrl}
            style={{
              background: 'linear-gradient(135deg, #D98880 0%, #C0392B 100%)',
              color: 'white',
              padding: '12px 32px',
              borderRadius: '30px',
              textDecoration: 'none',
              fontWeight: 'bold',
              fontSize: '1rem',
              boxShadow: '0 4px 15px rgba(192, 57, 43, 0.25)',
              display: 'inline-block',
            }}
          >
            Pedir Presupuesto
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;