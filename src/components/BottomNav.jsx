import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  FaHouse,
  FaCompass,
  FaCircleCheck,
  FaVideo,
  FaUser,
} from 'react-icons/fa6';

const TABS = [
  { to: '/home', label: 'Inicio', icon: FaHouse },
  { to: '/glosario', label: 'Categorías', icon: FaCompass },
  { to: '/practica', label: 'Practicar', icon: FaCircleCheck },
  { to: '/recursos', label: 'Recursos', icon: FaVideo },
  { to: '/perfil', label: 'Perfil', icon: FaUser },
];

export default function BottomNav() {
  const { pathname } = useLocation();
  const isActive = (to) => {
    if (to === '/home') return pathname === '/home';
    if (to === '/glosario') return pathname.startsWith('/glosario') || pathname.startsWith('/curso');
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <nav className="bottom-nav" aria-label="Navegación inferior">
      <div className="bottom-nav__inner">
        {TABS.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive: navActive }) =>
              `bottom-nav__item ${navActive || isActive(to) ? 'is-active' : ''}`
            }
          >
            <span className="bottom-nav__icon" aria-hidden="true">
              {React.createElement(icon, { size: 19 })}
            </span>
            <span className="bottom-nav__label">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
