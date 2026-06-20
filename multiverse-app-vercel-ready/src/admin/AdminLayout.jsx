import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, Flag, Palette, CreditCard, Settings, LogOut, ShieldCheck, ArrowLeft,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';

const navItems = [
  { to: '/admin', label: 'ড্যাশবোর্ড', icon: LayoutDashboard, end: true },
  { to: '/admin/users', label: 'ইউজার ম্যানেজমেন্ট', icon: Users },
  { to: '/admin/moderation', label: 'কনটেন্ট মডারেশন', icon: Flag },
  { to: '/admin/theme', label: 'থিম ও ব্র্যান্ডিং', icon: Palette },
  { to: '/admin/subscriptions', label: 'সাবস্ক্রিপশন', icon: CreditCard },
  { to: '/admin/settings', label: 'সিস্টেম সেটিংস', icon: Settings },
];

export default function AdminLayout() {
  const { isAdmin, loginAdmin, logoutAdmin } = useApp();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  if (!isAdmin) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-base)', padding: 20 }}>
        <div style={{ width: 340, background: 'var(--bg-surface)', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius-lg)', padding: 28, textAlign: 'center' }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              background: getColor('purple', 'light'),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 14px',
            }}
          >
            <ShieldCheck size={24} color={getColor('purple', 'deep')} />
          </div>
          <h2 style={{ fontSize: 18, marginBottom: 4 }}>Admin Panel</h2>
          <p style={{ fontSize: 12.5, color: 'var(--text-tertiary)', marginBottom: 18 }}>
            চালিয়ে যাওয়ার জন্য পাসওয়ার্ড দাও (ডেমো: admin123)
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!loginAdmin(password)) setError('ভুল পাসওয়ার্ড');
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="পাসওয়ার্ড"
              style={{
                border: '1px solid var(--border-soft)',
                borderRadius: 'var(--radius-md)',
                padding: '10px 14px',
                fontSize: 13.5,
                background: 'var(--bg-base)',
                color: 'var(--text-primary)',
              }}
            />
            {error && <p style={{ fontSize: 12, color: getColor('coral', 'base'), margin: 0 }}>{error}</p>}
            <button
              type="submit"
              style={{
                background: getColor('purple', 'base'),
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-pill)',
                padding: '10px 0',
                fontWeight: 700,
                fontSize: 13.5,
                cursor: 'pointer',
              }}
            >
              লগইন করো
            </button>
          </form>
          <button
            onClick={() => navigate('/')}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-tertiary)', fontSize: 12.5, marginTop: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center', width: '100%' }}
          >
            <ArrowLeft size={13} /> অ্যাপে ফিরে যাও
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '230px minmax(0,1fr)', background: 'var(--bg-base)' }} className="mv-admin-grid">
      <aside style={{ borderRight: '1px solid var(--border-soft)', padding: 18, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 22, padding: '0 4px' }}>
          <ShieldCheck size={20} color={getColor('purple', 'base')} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>Admin</span>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 'var(--radius-md)',
                fontSize: 13.5,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? getColor('purple', 'deep') : 'var(--text-secondary)',
                background: isActive ? getColor('purple', 'light') : 'transparent',
              })}
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button
            onClick={() => navigate('/')}
            style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: 13, padding: '8px 12px', cursor: 'pointer' }}
          >
            <ArrowLeft size={16} /> অ্যাপে ফিরে যাও
          </button>
          <button
            onClick={() => { logoutAdmin(); navigate('/'); }}
            style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'transparent', border: 'none', color: getColor('coral', 'base'), fontSize: 13, padding: '8px 12px', cursor: 'pointer' }}
          >
            <LogOut size={16} /> লগ-আউট
          </button>
        </div>
      </aside>
      <main style={{ padding: '24px 28px', minWidth: 0 }}>
        <Outlet />
      </main>

      <style>{`
        @media (max-width: 760px) {
          .mv-admin-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
