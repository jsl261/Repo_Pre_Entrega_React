import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-pink-100 py-4 px-6 shadow-sm flex flex-wrap justify-between items-center gap-2">
      <Link
        to="/"
        className="text-2xl font-bold text-pink-800 no-underline hover:opacity-90"
      >
        🧶 Rincón del Crochet
      </Link>
      <p className="text-sm text-pink-600 italic m-0">
        Hecho a mano con amor
      </p>
    </header>
  );
}