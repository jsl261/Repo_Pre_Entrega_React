import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header
      style={{
        background: 'linear-gradient(90deg, #fdf2f8 0%, #fce7f3 50%, #fdf2f8 100%)',
        borderBottom: '1px solid #f9a8d4',
        padding: '12px 20px',
        textAlign: 'center',
      }}
    >
      <Link
        to="/"
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          textDecoration: 'none',
          gap: '2px',
        }}
      >
        <span
          style={{
            fontSize: '1.45rem',
            fontWeight: '800',
            color: '#831843',
            letterSpacing: '0.3px',
          }}
        >
          🧶 Rincón del Crochet
        </span>
        <span
          style={{
            fontSize: '0.85rem',
            fontStyle: 'italic',
            color: '#9d174d',
          }}
        >
          Hecho a mano con amor
        </span>
      </Link>
    </header>
  );
}