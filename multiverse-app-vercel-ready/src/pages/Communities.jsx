import { useState } from 'react';
import { Camera, Code, BookOpen, Music, Compass as CompassIcon, Gamepad2, Users } from 'lucide-react';
import { communities } from '../data/content';
import { getColor } from '../data/colors';
import { formatCount } from '../utils/format';

const iconMap = { Camera, Code, BookOpen, Music, Compass: CompassIcon, Gamepad2 };

export default function Communities() {
  const [joined, setJoined] = useState(['g2', 'g5']);

  const toggleJoin = (id) => {
    setJoined((j) => (j.includes(id) ? j.filter((x) => x !== id) : [...j, id]));
  };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, marginBottom: 4 }}>কমিউনিটি</h2>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>
          তোমার আগ্রহের মানুষদের সাথে যুক্ত হও
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
        {communities.map((c) => {
          const Icon = iconMap[c.icon] || Users;
          const isJoined = joined.includes(c.id);
          return (
            <div
              key={c.id}
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-soft)',
                borderRadius: 'var(--radius-lg)',
                padding: 18,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 'var(--radius-md)',
                  background: getColor(c.color, 'light'),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 12,
                }}
              >
                <Icon size={22} color={getColor(c.color, 'deep')} />
              </div>
              <h3 style={{ fontSize: 15, marginBottom: 4 }}>{c.name}</h3>
              <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', margin: '0 0 8px', lineHeight: 1.5 }}>
                {c.description}
              </p>
              <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: '0 0 12px' }}>
                {formatCount(c.members)} সদস্য
              </p>
              <button
                onClick={() => toggleJoin(c.id)}
                style={{
                  width: '100%',
                  padding: '8px 0',
                  borderRadius: 'var(--radius-pill)',
                  border: isJoined ? '1px solid var(--border-mid)' : 'none',
                  background: isJoined ? 'transparent' : getColor(c.color, 'base'),
                  color: isJoined ? 'var(--text-secondary)' : 'white',
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                {isJoined ? 'যুক্ত আছো ✓' : 'যুক্ত হও'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
