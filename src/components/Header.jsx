import React from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FaRightFromBracket } from 'react-icons/fa6';
import BrandMark from './BrandMark';
import InstallPWAButton from './InstallPWAButton';
import { useAuth } from '../hooks/useAuth';
import { toast } from '../lib/toast';

const LINKS = [
  { to: '/home', label: 'Inicio' },
  { to: '/glosario', label: 'Categorías' },
  { to: '/practica', label: 'Practicar' },
  { to: '/recursos', label: 'Recursos' },
];

function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  if (!user) return null;

  const firstName = user.name.split(' ')[0];
  const isSectionActive = (to, navActive) => {
    if (navActive) return true;
    if (to === '/glosario') return pathname.startsWith('/curso');
    return false;
  };

  const handleLogout = () => {
    logout();
    toast('Sesión cerrada', { description: 'Tu progreso queda guardado en este navegador.' });
    navigate('/', { replace: true });
  };

  return (
    <header className="topbar">
      <div className="topbar__inner shell">
        <Link to="/home" className="brand" aria-label="EduIncluye, ir al inicio">
          <BrandMark size={42} decorative />
          <span className="brand__text">
            <strong>
              EduIncluye<span className="brand__dot">.</span>
            </strong>
            <span>Lengua de Señas Nicaragüense</span>
          </span>
        </Link>

        <nav className="topnav" aria-label="Navegación principal">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `topnav__link ${isSectionActive(link.to, isActive) ? 'is-active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/contacto"
            className={({ isActive }) => `topnav__link ${isActive ? 'is-active' : ''}`}
          >
            Contacto
          </NavLink>
        </nav>

        <div className="topbar__actions">
          <InstallPWAButton />
          <Link to="/perfil" className="user-chip" aria-label={`Mi perfil: ${user.name}`}>
            <span className="avatar avatar--sm">{initials(user.name)}</span>
            <span className="user-chip__name">{firstName}</span>
          </Link>
          <button
            type="button"
            className="icon-btn topbar__logout"
            onClick={handleLogout}
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
          >
            <FaRightFromBracket />
          </button>
        </div>
      </div>
    </header>
  );
}
