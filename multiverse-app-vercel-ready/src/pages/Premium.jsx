import { useState } from 'react';
import {
  BadgeCheck, Sparkles, Palette, PenLine, BarChart3, Check, X, Crown,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { accentOptions } from '../data/colors';
import Avatar from '../components/Avatar';

const featureIcons = [BadgeCheck, Crown, Palette, Sparkles, PenLine, BarChart3];

export default function Premium() {
  const { isPremium, subscribeToPremium, cancelPremium, premiumPlan, currentUser, setAccentColor } = useApp();
  const [confirming, setConfirming] = useState(false);

  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <div
        style={{
          borderRadius: 'var(--radius-lg)',
          padding: '32px 28px',
          background: `linear-gradient(135deg, ${getColor('purple', 'base')}, ${getColor('pink', 'base')})`,
          color: 'white',
          textAlign: 'center',
          marginBottom: 24,
        }}
      >
        <Crown size={36} style={{ marginBottom: 8 }} />
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, marginBottom: 6, color: 'white' }}>
          Multiverse+
        </h1>
        <p style={{ fontSize: 14, opacity: 0.9, margin: 0 }}>
          তোমার প্রোফাইলকে আলাদা করে তুলো, আরও বেশি ক্ষমতা নিয়ে পোস্ট করো
        </p>
        <p style={{ fontSize: 28, fontWeight: 800, margin: '16px 0 4px' }}>
          ৳{premiumPlan.monthlyPrice}<span style={{ fontSize: 14, fontWeight: 500, opacity: 0.85 }}>/মাস</span>
        </p>
      </div>

      {isPremium ? (
        <div
          style={{
            background: getColor('teal', 'light'),
            borderRadius: 'var(--radius-lg)',
            padding: 20,
            marginBottom: 20,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <Avatar user={currentUser} size={48} ring />
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, fontSize: 14, color: getColor('teal', 'deep'), margin: 0 }}>
              তুমি একজন Multiverse+ সদস্য! 🎉
            </p>
            <p style={{ fontSize: 12.5, color: getColor('teal', 'dark'), margin: '2px 0 0' }}>
              সব প্রিমিয়াম ফিচার চালু আছে
            </p>
          </div>
          {!confirming ? (
            <button
              onClick={() => setConfirming(true)}
              style={{ background: 'transparent', border: 'none', color: getColor('coral', 'base'), fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}
            >
              বাতিল করো
            </button>
          ) : (
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                onClick={() => { cancelPremium(); setConfirming(false); }}
                style={{ background: getColor('coral', 'base'), color: 'white', border: 'none', borderRadius: 'var(--radius-pill)', padding: '6px 12px', fontSize: 12, cursor: 'pointer' }}
              >
                নিশ্চিত
              </button>
              <button
                onClick={() => setConfirming(false)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: 12, cursor: 'pointer' }}
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={subscribeToPremium}
          style={{
            width: '100%',
            background: getColor('purple', 'base'),
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-pill)',
            padding: '14px 0',
            fontSize: 15,
            fontWeight: 700,
            cursor: 'pointer',
            marginBottom: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <Sparkles size={18} />
          এখনই Multiverse+ নাও (ডেমো)
        </button>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
        {premiumPlan.features.map((f, i) => {
          const Icon = featureIcons[i % featureIcons.length];
          return (
            <div
              key={f}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 16px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-soft)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  background: getColor('purple', 'light'),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={16} color={getColor('purple', 'deep')} />
              </div>
              <span style={{ fontSize: 13.5, color: 'var(--text-primary)' }}>{f}</span>
              {isPremium && <Check size={16} color={getColor('teal', 'base')} style={{ marginLeft: 'auto' }} />}
            </div>
          );
        })}
      </div>

      {isPremium && (
        <div style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>তোমার অ্যাকসেন্ট কালার বাছাই করো</p>
          <div style={{ display: 'flex', gap: 10 }}>
            {accentOptions.map((c) => (
              <button
                key={c}
                onClick={() => setAccentColor(c)}
                aria-label={c}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: getColor(c, 'base'),
                  border: currentUser.accentColor === c ? '3px solid var(--text-primary)' : '2px solid transparent',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
