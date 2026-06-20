import { useState } from 'react';
import { Heart, MessageCircle, Share2, Volume2, VolumeX, ChevronUp, ChevronDown } from 'lucide-react';
import Avatar from '../components/Avatar';
import { reels } from '../data/content';
import { getUserById } from '../data/users';
import { getColor } from '../data/colors';
import { formatCount } from '../utils/format';

export default function Reels() {
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState({});
  const [muted, setMuted] = useState(true);

  const reel = reels[index];
  const author = getUserById(reel.userId);
  const isLiked = !!liked[reel.id];
  const likeCount = reel.likes + (isLiked ? 1 : 0);

  const next = () => setIndex((i) => (i + 1) % reels.length);
  const prev = () => setIndex((i) => (i - 1 + reels.length) % reels.length);

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <div
        style={{
          position: 'relative',
          width: 360,
          height: 'min(640px, 80vh)',
          borderRadius: 'var(--radius-lg)',
          background: getColor(reel.color, 'light'),
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: getColor(reel.color, 'base'),
            opacity: 0.25,
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Avatar user={author} size={36} ring />
          <span style={{ fontWeight: 700, fontSize: 13, color: getColor(reel.color, 'deep') }}>{author?.name}</span>
        </div>

        <button
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'আনমিউট করো' : 'মিউট করো'}
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'rgba(0,0,0,0.25)',
            border: 'none',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        <p
          style={{
            position: 'absolute',
            bottom: 18,
            left: 14,
            right: 70,
            fontSize: 13,
            color: getColor(reel.color, 'deep'),
            fontWeight: 500,
            margin: 0,
          }}
        >
          {reel.caption}
        </p>

        <div
          style={{
            position: 'absolute',
            bottom: 18,
            right: 14,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <button
            onClick={() => setLiked((l) => ({ ...l, [reel.id]: !l[reel.id] }))}
            style={{ background: 'transparent', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, cursor: 'pointer' }}
          >
            <Heart
              size={24}
              color={isLiked ? getColor('pink', 'base') : getColor(reel.color, 'deep')}
              fill={isLiked ? getColor('pink', 'base') : 'none'}
            />
            <span style={{ fontSize: 11, color: getColor(reel.color, 'deep'), fontWeight: 600 }}>{formatCount(likeCount)}</span>
          </button>
          <button style={{ background: 'transparent', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, cursor: 'pointer' }}>
            <MessageCircle size={24} color={getColor(reel.color, 'deep')} />
            <span style={{ fontSize: 11, color: getColor(reel.color, 'deep'), fontWeight: 600 }}>মন্তব্য</span>
          </button>
          <button style={{ background: 'transparent', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, cursor: 'pointer' }}>
            <Share2 size={24} color={getColor(reel.color, 'deep')} />
            <span style={{ fontSize: 11, color: getColor(reel.color, 'deep'), fontWeight: 600 }}>শেয়ার</span>
          </button>
        </div>

        <button
          onClick={prev}
          aria-label="আগের রিল"
          style={{
            position: 'absolute',
            top: '50%',
            left: -50,
            transform: 'translateY(-50%)',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-soft)',
            borderRadius: '50%',
            width: 36,
            height: 36,
            display: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            right: -1,
            top: 0,
            bottom: 0,
            width: 4,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 4,
            padding: '40px 0',
          }}
        >
          {reels.map((_, i) => (
            <div
              key={i}
              style={{
                width: 4,
                flex: 1,
                maxHeight: 30,
                borderRadius: 2,
                background: i === index ? getColor(reel.color, 'deep') : 'rgba(0,0,0,0.15)',
              }}
            />
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12, marginLeft: 16 }}>
        <button
          onClick={prev}
          aria-label="আগের রিল"
          style={{
            width: 42,
            height: 42,
            borderRadius: '50%',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-secondary)',
          }}
        >
          <ChevronUp size={20} />
        </button>
        <button
          onClick={next}
          aria-label="পরের রিল"
          style={{
            width: 42,
            height: 42,
            borderRadius: '50%',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-secondary)',
          }}
        >
          <ChevronDown size={20} />
        </button>
      </div>
    </div>
  );
}
