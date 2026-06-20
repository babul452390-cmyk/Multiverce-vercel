import { getColor } from '../data/colors';

export default function Avatar({ user, size = 40, ring = false }) {
  if (!user) return null;
  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
  const bg = getColor(user.avatarColor, 'light');
  const fg = getColor(user.avatarColor, 'deep');
  const showPremiumGlow = ring && user.premium;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: '50%',
        padding: showPremiumGlow ? Math.max(2, size * 0.06) : 0,
        background: showPremiumGlow
          ? `conic-gradient(from 0deg, ${getColor('amber', 'base')}, ${getColor('coral', 'base')}, ${getColor('pink', 'base')}, ${getColor('purple', 'base')}, ${getColor('amber', 'base')})`
          : 'transparent',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: bg,
          color: fg,
          fontWeight: 600,
          fontFamily: 'var(--font-display)',
          fontSize: size * 0.38,
          userSelect: 'none',
          border: !showPremiumGlow && ring ? `2px solid ${getColor(user.avatarColor, 'base')}` : 'none',
          boxSizing: 'border-box',
        }}
      >
        {initials}
      </div>
    </div>
  );
}
