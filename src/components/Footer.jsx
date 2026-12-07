import React from 'react';
import './Footer.css';

const FALLBACK_AVATAR =
  'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=200&q=80';

// Número oficial de WhatsApp de Rincón del Crochet
const WHATSAPP_PHONE = '5491141906502';

const crearWhatsAppLink = (mensaje) => {
  const textoCodificado = encodeURIComponent(mensaje);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${textoCodificado}`;
};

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

  const mensajeWhatsApp =
    '¡Hola! Quisiera hacer una consulta sobre los productos artesanales de Rincón del Crochet 🧶';

  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-brand-section">
          <h3 className="footer-title">Rincón del Crochet</h3>
          <p className="footer-description">
            Hecho a mano con amor y dedicación.
          </p>

          {/* Tarjeta / Botón Vistoso de WhatsApp */}
          <a
            href={crearWhatsAppLink(mensajeWhatsApp)}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-badge-card"
            aria-label="Contactar por WhatsApp"
          >
            <div className="whatsapp-icon-wrapper">
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                className="whatsapp-svg"
              >
                <path
                  fill="currentColor"
                  d="M19.05 4.91A9.816 9.816 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01zm-7.01 15.24h-.01c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.57 3.72-8.29 8.29-8.29 2.21 0 4.29.86 5.85 2.43a8.232 8.232 0 0 1 2.43 5.86c0 4.57-3.72 8.29-8.29 8.29zm4.55-6.21c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.65.81-.8.97-.15.16-.3.18-.55.06-.25-.13-1.06-.39-2.02-1.25-.74-.66-1.24-1.47-1.39-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.76 2.69 4.27 3.77.6.26 1.07.41 1.44.53.6.19 1.15.16 1.59.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.18-.47-.31z"
                />
              </svg>
            </div>
            <div className="whatsapp-badge-text">
              <span className="whatsapp-badge-title">¿Tenés dudas o querés coordinar?</span>
              <span className="whatsapp-badge-sub">Hablanos por WhatsApp</span>
            </div>
          </a>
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