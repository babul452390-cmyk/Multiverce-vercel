import { useState } from 'react';
import { Palette, RotateCcw, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getColor, generateShades } from '../data/colors';

const colorLabels = {
  purple: 'পার্পল (ব্র্যান্ড/প্রাইমারি)',
  coral: 'কোরাল (এনার্জি/CTA)',
  teal: 'টিল (সাকসেস)',
  pink: 'পিংক (রিয়েকশন/লাভ)',
  amber: 'অ্যাম্বার (হাইলাইট)',
  blue: 'ব্লু (ইনফো/ভেরিফাই)',
};

export default function AdminTheme() {
  const { colorMapState, updateColorMap, resetColorMap } = useApp();
  const [draft, setDraft] = useState(colorMapState);
  const [saved, setSaved] = useState(false);

  const handleColorChange = (name, hex) => {
    setDraft((prev) => ({ ...prev, [name]: generateShades(hex) }));
    setSaved(false);
  };

  const handleSave = () => {
    updateColorMap(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    resetColorMap();
    setDraft(colorMapState);
  };

  return (
    <div>
      <h1 style={{ fontSize: 22, marginBottom: 4 }}>থিম ও ব্র্যান্ডিং</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 22 }}>
        প্লাটফর্মের কালার পরিবর্তন করো — পরিবর্তন সব ইউজারের জন্য সাথে সাথে apply হবে
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 24 }}>
        {Object.entries(draft).map(([name, shades]) => (
          <div
            key={name}
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-soft)',
              borderRadius: 'var(--radius-lg)',
              padding: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 12.5, fontWeight: 700 }}>{colorLabels[name] || name}</span>
              <input
                type="color"
                value={shades.base}
                onChange={(e) => handleColorChange(name, e.target.value)}
                style={{ width: 32, height: 32, border: 'none', borderRadius: 8, cursor: 'pointer', background: 'transparent' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
              {['light', 'base', 'dark', 'deep'].map((shade) => (
                <div
                  key={shade}
                  title={shade}
                  style={{ flex: 1, height: 24, borderRadius: 5, background: shades[shade] }}
                />
              ))}
            </div>
            <input
              type="text"
              value={shades.base}
              onChange={(e) => {
                if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) handleColorChange(name, e.target.value);
                else setDraft((prev) => ({ ...prev, [name]: { ...prev[name], base: e.target.value } }));
              }}
              style={{
                width: '100%',
                fontSize: 12,
                fontFamily: 'var(--font-mono)',
                border: '1px solid var(--border-soft)',
                borderRadius: 'var(--radius-sm)',
                padding: '6px 10px',
                background: 'var(--bg-base)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <button
          onClick={handleSave}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: getColor('purple', 'base'),
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-pill)',
            padding: '10px 20px',
            fontSize: 13.5,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {saved ? <Check size={16} /> : <Palette size={16} />}
          {saved ? 'সেভ হয়েছে!' : 'পরিবর্তন প্রকাশ করো'}
        </button>
        <button
          onClick={handleReset}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            background: 'transparent',
            border: '1px solid var(--border-soft)',
            borderRadius: 'var(--radius-pill)',
            padding: '10px 16px',
            fontSize: 13,
            color: 'var(--text-secondary)',
            cursor: 'pointer',
          }}
        >
          <RotateCcw size={14} /> ডিফল্টে ফিরে যাও
        </button>
      </div>

      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-soft)',
          borderRadius: 'var(--radius-lg)',
          padding: 18,
        }}
      >
        <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>লাইভ প্রিভিউ</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {Object.keys(draft).map((name) => (
            <span
              key={name}
              style={{
                background: getColor(name, 'light'),
                color: getColor(name, 'deep'),
                padding: '8px 14px',
                borderRadius: 'var(--radius-pill)',
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              {colorLabels[name]?.split(' ')[0] || name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
