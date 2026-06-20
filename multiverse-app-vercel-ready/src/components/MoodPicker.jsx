import { useState, useRef, useEffect } from 'react';
import { Heart, Sparkles, Laugh, CloudRain, Flame, Star, Zap, PartyPopper, Lock } from 'lucide-react';
import { moods, premiumMoods } from '../data/content';
import { getColor } from '../data/colors';
import { useApp } from '../context/AppContext';

const iconMap = { Heart, Sparkles, Laugh, CloudRain, Flame, Star, Zap, PartyPopper };

export default function MoodPicker({ postId, activeMood, onReact }) {
  const { isPremium } = useApp();
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(closeTimer.current);
  }, []);

  const handleEnter = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 250);
  };

  const allMoods = [...moods, ...premiumMoods];
  const activeMoodData = allMoods.find((m) => m.key === activeMood);
  const ActiveIcon = activeMoodData ? iconMap[activeMoodData.icon] : Heart;

  return (
    <div
      ref={wrapRef}
      style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {open && (
        <div
          role="menu"
          aria-label="রিয়েকশন বাছাই করো"
          style={{
            position: 'absolute',
            bottom: '100%',
            left: 0,
            marginBottom: 8,
            display: 'flex',
            gap: 6,
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-soft)',
            borderRadius: 'var(--radius-pill)',
            padding: '8px 10px',
            boxShadow: 'var(--shadow-card)',
            zIndex: 20,
            animation: 'mv-pop-in 0.18s ease-out',
          }}
        >
          {moods.map((mood, i) => {
            const Icon = iconMap[mood.icon];
            const isActive = activeMood === mood.key;
            return (
              <button
                key={mood.key}
                role="menuitem"
                aria-label={mood.label}
                onClick={() => {
                  onReact(postId, mood.key);
                  setOpen(false);
                }}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  border: isActive ? `2px solid ${getColor(mood.color, 'base')}` : 'none',
                  background: getColor(mood.color, 'light'),
                  color: getColor(mood.color, 'deep'),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'transform 0.15s ease',
                  animation: `mv-bubble-in 0.22s ease-out ${i * 0.03}s backwards`,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.18) translateY(-3px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1) translateY(0)')}
                title={mood.label}
              >
                <Icon size={18} strokeWidth={2.2} />
              </button>
            );
          })}

          <div style={{ width: 1, background: 'var(--border-soft)', margin: '4px 2px' }} />

          {premiumMoods.map((mood, i) => {
            const Icon = iconMap[mood.icon];
            const isActive = activeMood === mood.key;
            const locked = !isPremium;
            return (
              <button
                key={mood.key}
                role="menuitem"
                aria-label={locked ? `${mood.label} — প্রিমিয়াম প্রয়োজন` : mood.label}
                onClick={() => {
                  if (locked) return;
                  onReact(postId, mood.key);
                  setOpen(false);
                }}
                style={{
                  position: 'relative',
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  border: isActive ? `2px solid ${getColor(mood.color, 'base')}` : 'none',
                  background: getColor(mood.color, 'light'),
                  color: locked ? 'var(--text-tertiary)' : getColor(mood.color, 'deep'),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: locked ? 'not-allowed' : 'pointer',
                  opacity: locked ? 0.55 : 1,
                  transition: 'transform 0.15s ease',
                  animation: `mv-bubble-in 0.22s ease-out ${(moods.length + i) * 0.03}s backwards`,
                }}
                onMouseEnter={(e) => !locked && (e.currentTarget.style.transform = 'scale(1.18) translateY(-3px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1) translateY(0)')}
                title={locked ? `${mood.label} — Premium প্রয়োজন` : mood.label}
              >
                {locked ? <Lock size={13} /> : <Icon size={18} strokeWidth={2.2} />}
              </button>
            );
          })}
        </div>
      )}

      <button
        onClick={() => onReact(postId, activeMood || 'love')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          background: activeMoodData ? getColor(activeMoodData.color, 'light') : 'transparent',
          color: activeMoodData ? getColor(activeMoodData.color, 'deep') : 'var(--text-secondary)',
          border: 'none',
          borderRadius: 'var(--radius-pill)',
          padding: '6px 12px',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'background 0.15s ease',
        }}
      >
        <ActiveIcon size={16} strokeWidth={2.2} fill={activeMoodData ? 'currentColor' : 'none'} />
        {activeMoodData ? activeMoodData.label : 'রিয়েক্ট'}
      </button>

      <style>{`
        @keyframes mv-pop-in {
          from { opacity: 0; transform: translateY(6px) scale(0.92); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes mv-bubble-in {
          from { opacity: 0; transform: translateY(8px) scale(0.5); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
