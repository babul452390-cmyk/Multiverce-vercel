import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Home, Compass, Video, MessageCircle, User } from 'lucide-react';
import TopNav from './TopNav';
import Sidebar from './Sidebar';
import RightRail from './RightRail';
import { getColor } from '../data/colors';

const bottomItems = [
  { to: '/', icon: Home, label: 'হোম' },
  { to: '/explore', icon: Compass, label: 'এক্সপ্লোর' },
  { to: '/reels', icon: Video, label: 'রিলস' },
  { to: '/messages', icon: MessageCircle, label: 'মেসেজ' },
  { to: '/profile', icon: User, label: 'প্রোফাইল' },
];

export default function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const hideRightRail = ['/messages'].includes(location.pathname);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <TopNav />
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: hideRightRail ? '220px minmax(0,1fr)' : '220px minmax(0,1fr) 240px',
          gap: 24,
          padding: '20px 20px 60px',
        }}
        className="mv-layout"
      >
        <aside className="mv-sidebar">
          <Sidebar />
        </aside>

        <main style={{ minWidth: 0 }}>
          <Outlet />
        </main>

        {!hideRightRail && (
          <aside className="mv-rightrail">
            <RightRail />
          </aside>
        )}
      </div>

      <nav
        className="mv-bottom-nav"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          background: 'var(--bg-surface)',
          borderTop: '1px solid var(--border-soft)',
          display: 'none',
          justifyContent: 'space-around',
          padding: '8px 4px',
          zIndex: 50,
        }}
      >
        {bottomItems.map(({ to, icon: Icon, label }) => {
          const active = location.pathname === to;
          return (
            <button
              key={to}
              onClick={() => navigate(to)}
              aria-label={label}
              style={{
                background: 'transparent',
                border: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                color: active ? getColor('purple', 'base') : 'var(--text-tertiary)',
                padding: '4px 10px',
                cursor: 'pointer',
              }}
            >
              <Icon size={21} strokeWidth={active ? 2.4 : 2} />
              <span style={{ fontSize: 10, fontWeight: active ? 700 : 500 }}>{label}</span>
            </button>
          );
        })}
      </nav>

      <style>{`
        @media (max-width: 1000px) {
          .mv-rightrail { display: none; }
          .mv-layout { grid-template-columns: 220px minmax(0,1fr) !important; }
        }
        @media (max-width: 860px) {
          .mv-sidebar { display: none; }
          .mv-layout { grid-template-columns: minmax(0,1fr) !important; padding: 16px 12px 80px !important; }
          .mv-bottom-nav { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
