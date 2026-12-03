import React from 'react';
import './Footer.css';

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

const Footer = () => {
  const equipo = [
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

  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-brand-section">
          <h3 className="footer-title">Rincón del Crochet</h3>
          <p className="footer-description">
            Hecho a mano con amor y dedicación.
          </p>
        </div>

        <div className="footer-team-section">
          <span className="team-label">Equipo:</span>
          <div className="team-row">
            {equipo.map((miembro) => (
              <a
                key={miembro.correo}
                href={crearMailtoEquipo(miembro)}
                className="team-card"
                style={{ textDecoration: 'none', color: 'inherit' }}
                aria-label={`Enviar correo a ${miembro.nombre}`}
              >
                <img
                  src={miembro.imagen}
                  alt={miembro.nombre}
                  className="team-avatar"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_AVATAR;
                  }}
                />
                <div className="team-info">
                  <span className="team-name">{miembro.nombre}</span>
                  <span className="team-email">{miembro.correo}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Rincón del Crochet. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;