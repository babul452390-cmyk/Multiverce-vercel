import { useState } from 'react';
import { BadgeCheck, Ban, ShieldCheck, Search } from 'lucide-react';
import Avatar from '../components/Avatar';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { formatCount } from '../utils/format';

export default function AdminUsers() {
  const { directory, setPersonOverride } = useApp();
  const [query, setQuery] = useState('');

  const filtered = directory.filter(
    (u) => u.name.includes(query) || u.handle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h1 style={{ fontSize: 22, marginBottom: 4 }}>ইউজার ম্যানেজমেন্ট</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 18 }}>
        ইউজার ভেরিফাই, প্রিমিয়াম গিফট, অথবা সাসপেন্ড করো
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-soft)',
          borderRadius: 'var(--radius-pill)',
          padding: '9px 14px',
          marginBottom: 16,
          maxWidth: 320,
        }}
      >
        <Search size={15} color="var(--text-tertiary)" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="নাম বা হ্যান্ডেল খোঁজো..."
          style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: 13, flex: 1, color: 'var(--text-primary)' }}
        />
      </div>

      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        {filtered.map((u, i) => (
          <div
            key={u.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 16px',
              borderBottom: i < filtered.length - 1 ? '1px solid var(--border-soft)' : 'none',
              flexWrap: 'wrap',
            }}
          >
            <Avatar user={u} size={38} ring={u.premium} />
            <div style={{ minWidth: 0, flex: '1 1 160px' }}>
              <p style={{ fontSize: 13.5, fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
                {u.name}
                {u.verified && <BadgeCheck size={13} color={getColor('blue', 'base')} />}
              </p>
              <p style={{ fontSize: 11.5, color: 'var(--text-tertiary)', margin: 0 }}>
                @{u.handle} · {formatCount(u.followers)} ফলোয়ার · {u.role === 'moderator' ? 'মডারেটর' : 'ইউজার'}
              </p>
            </div>

            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                padding: '3px 9px',
                borderRadius: 'var(--radius-pill)',
                background: u.status === 'banned' ? getColor('coral', 'light') : getColor('teal', 'light'),
                color: u.status === 'banned' ? getColor('coral', 'deep') : getColor('teal', 'deep'),
              }}
            >
              {u.status === 'banned' ? 'ব্যানড' : 'একটিভ'}
            </span>

            <div style={{ display: 'flex', gap: 6 }}>
              <ToggleBtn
                active={u.verified}
                onClick={() => setPersonOverride(u.id, { verified: !u.verified })}
                icon={BadgeCheck}
                label="ভেরিফাই"
                color="blue"
              />
              <ToggleBtn
                active={u.premium}
                onClick={() => setPersonOverride(u.id, { premium: !u.premium })}
                icon={ShieldCheck}
                label="প্রিমিয়াম"
                color="amber"
              />
              <ToggleBtn
                active={u.status === 'banned'}
                onClick={() => setPersonOverride(u.id, { status: u.status === 'banned' ? 'active' : 'banned' })}
                icon={Ban}
                label="ব্যান"
                color="coral"
              />
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p style={{ padding: 20, fontSize: 13, color: 'var(--text-tertiary)', textAlign: 'center' }}>কোনো ইউজার পাওয়া যায়নি</p>
        )}
      </div>
    </div>
  );
}

function ToggleBtn({ active, onClick, icon: Icon, label, color }) {
  return (
    <button
      onClick={onClick}
      title={label}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        background: active ? getColor(color, 'light') : 'var(--bg-sunken)',
        color: active ? getColor(color, 'deep') : 'var(--text-tertiary)',
        border: 'none',
        borderRadius: 'var(--radius-pill)',
        padding: '6px 10px',
        fontSize: 11.5,
        fontWeight: 600,
        cursor: 'pointer',
      }}
    >
      <Icon size={13} />
      {label}
    </button>
  );
}
