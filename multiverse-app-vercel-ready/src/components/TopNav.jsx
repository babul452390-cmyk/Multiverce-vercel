import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Sparkles, Home, Compass, MessageCircle, Bell, Sun, Moon, Search, Menu, X, Crown, Megaphone } from 'lucide-react';
import Avatar from './Avatar';
import Sidebar from './Sidebar';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { timeAgo } from '../utils/format';

export default function TopNav() {
  const { theme, toggleTheme, notifications, markNotificationsRead, currentUser, getPerson, isPremium, announcement } = useApp();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <>
      {announcement && (
        <div
          style={{
            background: getColor('amber', 'base'),
            color: 'white',
            fontSize: 12.5,
            fontWeight: 600,
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            textAlign: 'center',
          }}
        >
          <Megaphone size={14} />
          {announcement.text}
        </div>
      )}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-soft)',
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 20px',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <button
              className="mv-mobile-only"
              onClick={() => setShowMobileMenu(true)}
              aria-label="মেনু খোলো"
              style={{ background: 'transparent', border: 'none', display: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}
            >
              <Menu size={22} />
            </button>

            <button
              onClick={() => navigate('/')}
              style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'transparent', border: 'none', cursor: 'pointer' }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: getColor('purple', 'base'),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Sparkles size={17} color="white" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 19, color: getColor('purple', 'deep') }}>
                multiverse
              </span>
            </button>

            <div
              className="mv-desktop-only"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--bg-sunken)',
                borderRadius: 'var(--radius-pill)',
                padding: '8px 14px',
                width: 280,
              }}
            >
              <Search size={16} color="var(--text-tertiary)" />
              <input
                placeholder="খোঁজো মাল্টিভার্সে..."
                style={{
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: 13,
                  color: 'var(--text-primary)',
                  width: '100%',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <NavIconButton onClick={() => navigate('/')} active={location.pathname === '/'}>
              <Home size={20} />
            </NavIconButton>
            <NavIconButton onClick={() => navigate('/explore')} active={location.pathname === '/explore'}>
              <Compass size={20} />
            </NavIconButton>
            <NavIconButton onClick={() => navigate('/messages')} active={location.pathname === '/messages'}>
              <MessageCircle size={20} />
            </NavIconButton>

            <button
              onClick={() => navigate('/premium')}
              title="Multiverse+"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                background: isPremium ? getColor('amber', 'light') : 'transparent',
                border: isPremium ? 'none' : '1px solid var(--border-soft)',
                borderRadius: 'var(--radius-pill)',
                padding: '6px 12px',
                color: getColor('amber', 'deep'),
                fontSize: 12.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
              className="mv-desktop-only"
            >
              <Crown size={14} />
              {isPremium ? 'Premium' : 'Premium নাও'}
            </button>

            <div style={{ position: 'relative' }}>
              <NavIconButton
                onClick={() => {
                  setShowNotifs((s) => !s);
                  if (!showNotifs) markNotificationsRead();
                }}
              >
                <Bell size={20} />
                {unread > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: getColor('coral', 'base'),
                    }}
                  />
                )}
              </NavIconButton>

              {showNotifs && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '110%',
                    width: 300,
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-soft)',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-card)',
                    padding: 8,
                    zIndex: 40,
                  }}
                >
                  <p style={{ fontSize: 13, fontWeight: 700, padding: '6px 8px', margin: 0 }}>নোটিফিকেশন</p>
                  {notifications.map((n) => {
                    const u = getPerson(n.userId);
                    return (
                      <div key={n.id} style={{ display: 'flex', gap: 8, padding: '8px', borderRadius: 'var(--radius-sm)' }}>
                        <Avatar user={u} size={32} />
                        <div>
                          <p style={{ fontSize: 12, margin: 0 }}>
                            <strong>{u?.name}</strong> {n.text}
                          </p>
                          <p style={{ fontSize: 11, color: 'var(--text-tertiary)', margin: 0 }}>{timeAgo(n.timestamp)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <NavIconButton onClick={toggleTheme} aria-label="থিম পরিবর্তন">
              {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
            </NavIconButton>

            <button onClick={() => navigate('/profile')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex' }}>
              <Avatar user={currentUser} size={32} ring={isPremium} />
            </button>
          </div>
        </div>

        {showMobileMenu && (
          <div
            style={{ position: 'fixed', inset: 0, background: 'rgba(20,18,28,0.5)', zIndex: 60 }}
            onClick={() => setShowMobileMenu(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 260,
                height: '100%',
                background: 'var(--bg-surface)',
                padding: 16,
              }}
            >
              <button
                onClick={() => setShowMobileMenu(false)}
                aria-label="বন্ধ করো"
                style={{ background: 'transparent', border: 'none', marginBottom: 12, color: 'var(--text-primary)', cursor: 'pointer' }}
              >
                <X size={22} />
              </button>
              <div onClick={() => setShowMobileMenu(false)}>
                <Sidebar />
              </div>
            </div>
          </div>
        )}

        <style>{`
          @media (max-width: 860px) {
            .mv-desktop-only { display: none !important; }
            .mv-mobile-only { display: flex !important; }
          }
        `}</style>
      </header>
    </>
  );
}

function NavIconButton({ children, onClick, active }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'relative',
        width: 38,
        height: 38,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: active ? 'var(--bg-sunken)' : 'transparent',
        border: 'none',
        borderRadius: '50%',
        color: active ? getColor('purple', 'base') : 'var(--text-secondary)',
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
}
