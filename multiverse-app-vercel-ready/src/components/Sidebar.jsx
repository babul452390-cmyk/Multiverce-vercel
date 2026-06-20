import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Compass, Video, Users, MessageCircle, Bookmark, User, Flame, Crown, ShieldCheck } from 'lucide-react';
import { getColor } from '../data/colors';
import { useApp } from '../context/AppContext';

export default function Sidebar() {
  const navigate = useNavigate();
  const { isPremium, isAdmin, featureFlags } = useApp();

  const navItems = [
    { to: '/', label: 'হোম ফিড', icon: Home },
    { to: '/explore', label: 'এক্সপ্লোর', icon: Compass },
    ...(featureFlags.reels ? [{ to: '/reels', label: 'রিলস', icon: Video }] : []),
    ...(featureFlags.communities ? [{ to: '/communities', label: 'কমিউনিটি', icon: Users }] : []),
    { to: '/messages', label: 'মেসেজ', icon: MessageCircle },
    { to: '/saved', label: 'সেভড', icon: Bookmark },
    { to: '/profile', label: 'প্রোফাইল', icon: User },
  ];

  return (
    <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '4px 0' }}>
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 14px',
            borderRadius: 'var(--radius-md)',
            fontSize: 14,
            fontWeight: isActive ? 700 : 500,
            color: isActive ? getColor('purple', 'deep') : 'var(--text-secondary)',
            background: isActive ? getColor('purple', 'light') : 'transparent',
          })}
        >
          <Icon size={19} strokeWidth={2} />
          {label}
        </NavLink>
      ))}

      <button
        onClick={() => navigate('/premium')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 14px',
          borderRadius: 'var(--radius-md)',
          fontSize: 14,
          fontWeight: 600,
          color: getColor('amber', 'deep'),
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <Crown size={19} strokeWidth={2} />
        {isPremium ? 'Multiverse+' : 'Premium নাও'}
      </button>

      <div
        style={{
          marginTop: 16,
          padding: 14,
          borderRadius: 'var(--radius-md)',
          background: getColor('amber', 'light'),
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <Flame size={14} color={getColor('amber', 'deep')} />
          <p style={{ fontSize: 12, fontWeight: 700, color: getColor('amber', 'deep'), margin: 0 }}>
            আজকের ট্রেন্ড
          </p>
        </div>
        <p style={{ fontSize: 12, color: getColor('amber', 'dark'), margin: 0 }}>#MultiverseLaunch</p>
      </div>

      <button
        onClick={() => navigate('/admin')}
        style={{
          marginTop: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '8px 14px',
          borderRadius: 'var(--radius-md)',
          fontSize: 12,
          fontWeight: 600,
          color: 'var(--text-tertiary)',
          background: 'transparent',
          border: '1px dashed var(--border-mid)',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <ShieldCheck size={15} />
        {isAdmin ? 'Admin Panel' : 'Admin লগইন'}
      </button>
    </nav>
  );
}
