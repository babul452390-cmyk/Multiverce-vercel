import { useState } from 'react';
import { Video, Users2, BarChart3, Sparkles, Megaphone, Send, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';

const flagMeta = [
  { key: 'reels', label: 'রিলস', icon: Video, desc: 'ভার্টিকাল ভিডিও ফিড চালু/বন্ধ করো' },
  { key: 'communities', label: 'কমিউনিটি', icon: Users2, desc: 'কমিউনিটি/গ্রুপ ফিচার চালু/বন্ধ করো' },
  { key: 'polls', label: 'পোল', icon: BarChart3, desc: 'পোস্টে পোল তৈরি করার অপশন' },
  { key: 'aiTools', label: 'AI টুলস', icon: Sparkles, desc: 'ক্যাপশন/রিরাইট AI ফিচার চালু/বন্ধ করো' },
];

export default function AdminSettings() {
  const { featureFlags, toggleFeatureFlag, announcement, broadcastAnnouncement } = useApp();
  const [text, setText] = useState('');

  return (
    <div>
      <h1 style={{ fontSize: 22, marginBottom: 4 }}>সিস্টেম সেটিংস</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 22 }}>
        ফিচার ফ্ল্যাগ ও সাইট-ওয়াইড অ্যানাউন্সমেন্ট নিয়ন্ত্রণ করো
      </p>

      <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>ফিচার ফ্ল্যাগ</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
        {flagMeta.map((f) => (
          <div
            key={f.key}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-soft)',
              borderRadius: 'var(--radius-lg)',
              padding: '14px 16px',
            }}
          >
            <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-md)', background: getColor('purple', 'light'), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <f.icon size={17} color={getColor('purple', 'deep')} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 13.5, fontWeight: 600, margin: 0 }}>{f.label}</p>
              <p style={{ fontSize: 11.5, color: 'var(--text-tertiary)', margin: 0 }}>{f.desc}</p>
            </div>
            <Switch checked={featureFlags[f.key]} onChange={() => toggleFeatureFlag(f.key)} />
          </div>
        ))}
      </div>

      <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>সাইট-ওয়াইড অ্যানাউন্সমেন্ট</p>
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius-lg)', padding: 16 }}>
        {announcement && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: getColor('amber', 'light'), borderRadius: 'var(--radius-md)', padding: '10px 14px', marginBottom: 12 }}>
            <Megaphone size={15} color={getColor('amber', 'deep')} />
            <span style={{ fontSize: 12.5, color: getColor('amber', 'dark'), flex: 1 }}>{announcement.text}</span>
            <button onClick={() => broadcastAnnouncement(null)} style={{ background: 'transparent', border: 'none', color: getColor('amber', 'deep'), cursor: 'pointer', display: 'flex' }}>
              <X size={15} />
            </button>
          </div>
        )}
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="যেমন: আগামীকাল রাত ১২টায় মেইনটেন্যান্স হবে"
            style={{
              flex: 1,
              border: '1px solid var(--border-soft)',
              borderRadius: 'var(--radius-pill)',
              padding: '9px 14px',
              fontSize: 13,
              background: 'var(--bg-base)',
              color: 'var(--text-primary)',
            }}
          />
          <button
            onClick={() => { if (text.trim()) { broadcastAnnouncement(text.trim()); setText(''); } }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: getColor('purple', 'base'),
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-pill)',
              padding: '9px 16px',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Send size={14} /> প্রকাশ করো
          </button>
        </div>
      </div>
    </div>
  );
}

function Switch({ checked, onChange }) {
  return (
    <button
      onClick={onChange}
      style={{
        width: 42,
        height: 24,
        borderRadius: 'var(--radius-pill)',
        background: checked ? getColor('teal', 'base') : 'var(--border-mid)',
        border: 'none',
        cursor: 'pointer',
        position: 'relative',
        flexShrink: 0,
        transition: 'background 0.2s',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 3,
          left: checked ? 21 : 3,
          width: 18,
          height: 18,
          borderRadius: '50%',
          background: 'white',
          transition: 'left 0.2s',
        }}
      />
    </button>
  );
}
