import type { FC } from 'react';
import { NavLink } from 'react-router-dom';
import { CATALOG_VERSION } from '@/domain/types';

const NAVIGATION_ITEMS = [
  { name: 'Inicio', href: '/' },
  { name: 'Inventario', href: '/inventario' },
  { name: 'Consejos', href: '/consejos' },
  { name: 'Perfil', href: '/perfil' },
];

export interface NavigationHeaderProps {
  ar?: number;
  wl?: number;
}

export const NavigationHeader: FC<NavigationHeaderProps> = ({ ar = 42, wl = 5 }) => {
  return (
    <header className="bg-surface border-b border-line px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <div>
          <h1 className="text-2xl font-display text-cream">Bitácora de Viajero</h1>
          <p className="text-xs text-muted">Versión catálogo: {CATALOG_VERSION}</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-4 text-sm text-muted">
            <span>AR {ar}</span>
            <span>WL {wl}</span>
          </div>

          <nav className="flex items-center gap-2">
            {NAVIGATION_ITEMS.map((item) => (
              <NavItem key={item.href} href={item.href} name={item.name} />
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

interface NavItemProps {
  href: string;
  name: string;
}

const NavItem: FC<NavItemProps> = ({ href, name }) => {
  return (
    <NavLink
      to={href}
      className={({ isActive }) =>
        `px-3 py-1 rounded transition-colors ${
          isActive
            ? 'bg-gold text-bg font-semibold'
            : 'text-muted hover:text-cream hover:bg-surface-raised'
        }`
      }
    >
      {name}
    </NavLink>
  );
};
