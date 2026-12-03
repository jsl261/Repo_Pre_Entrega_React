import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCarrito } from '../context/CarritoContext';
import './Navbar.css';

const ADMIN_EMAILS = ['jael.guerra@gmail.com', 'indira@rincondelcrochet.com'];

const Navbar = ({ cartCount }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const [terminoBusqueda, setTerminoBusqueda] = useState(searchParams.get('q') || '');
  const { user, loading: cargandoAuth, logout } = useAuth();
  const { totalItems } = useCarrito();
  const navigate = useNavigate();

  useEffect(() => {
    setTerminoBusqueda(searchParams.get('q') || '');
  }, [searchParams]);

  const cantidadCarrito = totalItems ?? cartCount ?? 0;
  const emailNormalizado = (user?.email || '').trim().toLowerCase();
  const isAdmin = Boolean(
    user && (user.role === 'admin' || user.rol === 'admin' || ADMIN_EMAILS.includes(emailNormalizado))
  );

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await logout();
      setIsOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const navegarABusqueda = (valor) => {
    const limpio = valor.trim();
    setIsOpen(false);
    if (limpio) {
      navigate(`/productos?q=${encodeURIComponent(limpio)}`);
    } else {
      navigate('/productos');
    }
  };

  const handleBuscarSubmit = (e) => {
    e.preventDefault();
    navegarABusqueda(terminoBusqueda);
  };

  return (
    <header className="main-header">
      <nav className="custom-navbar">
        <div className="navbar-top-row">
          <Link to="/" className="navbar-brand" onClick={handleLinkClick}>
            Rincón del Crochet
          </Link>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menú de navegación"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>

        <div className={`navbar-collapse ${isOpen ? 'open' : ''}`}>
          <div className="navbar-left">
            <ul className="navbar-nav">
              <li>
                <NavLink to="/" className="nav-link" end onClick={handleLinkClick}>
                  Inicio
                </NavLink>
              </li>
              <li>
                <NavLink to="/productos" className="nav-link" onClick={handleLinkClick}>
                  Productos
                </NavLink>
              </li>
              <li>
                <NavLink to="/nosotros" className="nav-link" onClick={handleLinkClick}>
                  Nosotros
                </NavLink>
              </li>

              {!cargandoAuth && user && isAdmin && (
                <>
                  <li>
                    <NavLink
                      to="/agregar-producto"
                      className="nav-link"
                      onClick={handleLinkClick}
                    >
                      Agregar Producto
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/admin/productos"
                      className="nav-link"
                      onClick={handleLinkClick}
                    >
                      Admin Productos
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/admin/cupones"
                      className="nav-link"
                      onClick={handleLinkClick}
                    >
                      Cupones
                    </NavLink>
                  </li>
                </>
              )}

              {user ? (
                <>
                  <li>
                    <span className="nav-link" style={{ cursor: 'default', opacity: 0.9 }}>
                      👤 {user.email}
                    </span>
                  </li>
                  <li>
                    <a
                      href="#logout"
                      onClick={handleLogout}
                      className="nav-link"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                      Salir
                    </a>
                  </li>
                </>
              ) : (
                <li>
                  <NavLink to="/login" className="nav-link" onClick={handleLinkClick}>
                    👤 Ingresar
                  </NavLink>
                </li>
              )}
            </ul>
          </div>

          <div className="navbar-right">
            <form className="search-container" onSubmit={handleBuscarSubmit}>
              <input
                type="text"
                placeholder="Buscar..."
                className="search-input"
                value={terminoBusqueda}
                onChange={(e) => setTerminoBusqueda(e.target.value)}
                aria-label="Buscar por nombre o descripción"
              />
              <button
                type="submit"
                className="search-btn"
              >
                Buscar
              </button>
            </form>

            <Link to="/carrito" className="cart-link" onClick={handleLinkClick}>
              🛒 Carrito <span className="cart-badge">{cantidadCarrito}</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;