import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getAsset } from '../../modules/assets/asset.service';
import { useAuth } from '../../modules/auth/context';
import { Button } from '../ui/button';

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
  const { logout, business } = useAuth();

  return (
    <aside
      style={{
        width: collapsed ? 80 : 250,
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
          height: 80,
          display: 'flex',
          alignItems: 'center',
          padding: '0 12px',
          gap: 12,
          borderBottom: '1px solid #1f2937',
        }}
      >
        <Button
          onClick={onToggle}
          variant='ghost'
          style={{ fontSize: 24, color: '#ffffffff' }}
          title="Expandir / Contraer menú"
        >
          ☰
        </Button>

        {!collapsed && (
          <Button variant='ghost' style={{ display: 'flex', gap: 12, fontSize: 20, fontWeight: 'bold', color: '#ffffffff', flex: 1, justifyContent: 'flex-start' }} onClick={() => navigate('/')}>
            <img
              src={getAsset('app.logo')}
              alt="ColmApp"
              style={{ height: 28 }}
            />
            <span>{business?.name ?? 'ColmApp'}</span>
          </Button>
        )}
      </div>

      {/* Menu */}
      <nav style={{ flex: 1, padding: 10 }}>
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
                style={{ width: 32, height: 32 }}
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
        <Button
          onClick={() => logout()}
          variant='ghost'
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, color: '#ff4d4f' }}
        >
          <span style={{ fontSize: 24 }}>⏻</span>
          {!collapsed && <span>Salir</span>}
        </Button>
      </div>
    </aside>
  );
};

export default Sidebar;
