import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getAsset } from '../../modules/assets/asset.service';
import { useAuth } from '../../modules/auth/context';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const menuItems = [
  {
    key: 'sale',
    label: 'Ventas',
    path: '/sale/new',
    icon: 'icons.sale',
  },
  {
    key: 'products',
    label: 'Productos',
    path: '/products',
    icon: 'icons.products',
  },
  {
    key: 'reports',
    label: 'Reportes',
    path: '/reports',
    icon: 'icons.reports',
  },
  {
    key: 'settings',
    label: 'Configuración',
    path: '/settings',
    icon: 'icons.settings',
  },
];

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  return (
    <aside
      style={{
        width: collapsed ? 64 : 220,
        transition: 'width 0.2s ease',
        background: '#111827',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
      }}
    >
      {/* Header */}
      <div
        style={{
          height: 56,
          display: 'flex',
          alignItems: 'center',
          padding: '0 12px',
          gap: 12,
          borderBottom: '1px solid #1f2937',
        }}
      >
        <button
          onClick={onToggle}
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            border: 'none',
            background: '#1f2937',
            color: '#fff',
            cursor: 'pointer',
            fontSize: 18,
          }}
          title="Expandir / Contraer menú"
        >
          ☰
        </button>

        {!collapsed && (
          <img
            src={getAsset('app.logo')}
            alt="ColmApp"
            style={{ height: 28 }}
          />
        )}
      </div>

      {/* Menu */}
      <nav style={{ flex: 1, padding: 8 }}>
        {menuItems.map((item) => {
          const active = location.pathname.startsWith(item.path);

          return (
            <div
              key={item.key}
              onClick={() => navigate(item.path)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                borderRadius: 8,
                cursor: 'pointer',
                background: active ? '#1f2937' : 'transparent',
                marginBottom: 4,
              }}
            >
              <img
                src={getAsset(item.icon)}
                alt={item.label}
                style={{ width: 20, height: 20 }}
              />

              {!collapsed && (
                <span style={{ fontSize: 14 }}>{item.label}</span>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div
        style={{
          padding: 12,
          borderTop: '1px solid #1f2937',
        }}
      >
        <div
          onClick={() => logout()}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            cursor: 'pointer',
            padding: '8px 12px',
            borderRadius: 8,
          }}
        >
          <span style={{ fontSize: 18 }}>⏻</span>
          {!collapsed && <span>Salir</span>}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
