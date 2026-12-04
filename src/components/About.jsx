import React from 'react';

const FALLBACK_AVATAR =
  'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=200&q=80';

const crearMailtoEquipo = (miembro) => {
  const asunto = encodeURIComponent(
    `Consulta para ${miembro.nombre} - Rincón del Crochet`
  );
  const cuerpo = encodeURIComponent(
    `¡Hola ${miembro.nombre}! Me gustaría ponerme en contacto desde Rincón del Crochet.\n\n`
  );
  return `mailto:${miembro.correo}?subject=${asunto}&body=${cuerpo}`;
};

const EQUIPO_TALLER = [
  {
    nombre: 'Julian Salazar',
    correo: 'julian@rincondelcrochet.com',
    imagen: '/images/julian.jpeg',
  },
  {
    nombre: 'Jael Guerra',
    correo: 'jael@rincondelcrochet.com',
    imagen: '/images/jael.jpeg',
  },
  {
    nombre: 'Indira Lara',
    correo: 'indira@rincondelcrochet.com',
    imagen: '/images/indira.jpeg',
  },
];

function About() {
  const correoDestino = 'contacto@rincondelcrochet.com';
  const asunto = encodeURIComponent(
    'Solicitud de Presupuesto - Rincón del Crochet'
  );
  const mensaje = encodeURIComponent(
    '¡Hola! Me gustaría solicitar un presupuesto personalizado para el siguiente producto teñido/tejido:\n\n' +
      '- Producto o Idea:\n' +
      '- Medidas / Tamaño aproximado:\n' +
      '- Colores preferidos:\n\n' +
      '¡Muchas gracias!'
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
          maxWidth: '980px',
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

        {/* Sección de Equipo sincronizada con el Footer */}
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

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '20px',
            }}
          >
            {EQUIPO_TALLER.map((miembro) => (
              <a
                key={miembro.correo}
                href={crearMailtoEquipo(miembro)}
                aria-label={`Enviar correo a ${miembro.nombre}`}
                style={{
                  flex: '1 1 265px',
                  maxWidth: '305px',
                  background: '#FDFBF7',
                  border: '1px solid #E2D2C5',
                  borderRadius: '16px',
                  padding: '20px 16px',
                  boxShadow: '0 4px 12px rgba(139, 90, 43, 0.05)',
                  textDecoration: 'none',
                  color: '#5C4033',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <img
                  src={miembro.imagen}
                  alt={miembro.nombre}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_AVATAR;
                  }}
                  style={{
                    width: '88px',
                    height: '88px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    display: 'block',
                    border: '2px solid #c2185b',
                  }}
                />
                <strong style={{ fontSize: '1.15rem', color: '#5C4033' }}>
                  {miembro.nombre}
                </strong>
                <span
                  style={{
                    fontSize: '0.86rem',
                    color: '#c2185b',
                    fontWeight: '600',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {miembro.correo}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Encargos y Presupuestos */}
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