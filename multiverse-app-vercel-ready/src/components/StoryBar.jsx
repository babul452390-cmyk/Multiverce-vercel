import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import Avatar from './Avatar';
import { stories } from '../data/content';
import { getUserById } from '../data/users';
import { getColor } from '../data/colors';

export default function StoryBar() {
  const [activeStory, setActiveStory] = useState(null);
  const [viewedIds, setViewedIds] = useState([]);

  const openStory = (story) => {
    setActiveStory(story);
    setViewedIds((v) => (v.includes(story.id) ? v : [...v, story.id]));
  };

  return (
    <>
      <div
        className="scrollbar-none"
        style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}
      >
        <button
          onClick={() => alert('তোমার নিজের স্টোরি যুক্ত করতে ছবি/ভিডিও বাছাই করো (ডেমো)')}
          style={{
            flexShrink: 0,
            width: 64,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: getColor('purple', 'base'),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px dashed ' + getColor('purple', 'light'),
            }}
          >
            <Plus size={22} color="white" />
          </div>
          <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>তোমার স্টোরি</span>
        </button>

        {stories.map((story) => {
          const user = getUserById(story.userId);
          const viewed = story.viewed || viewedIds.includes(story.id);
          return (
            <button
              key={story.id}
              onClick={() => openStory(story)}
              style={{
                flexShrink: 0,
                width: 64,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  padding: 2,
                  background: viewed ? 'var(--border-mid)' : getColor(story.color, 'base'),
                }}
              >
                <div style={{ background: 'var(--bg-base)', borderRadius: '50%', padding: 2, height: '100%' }}>
                  <Avatar user={user} size={48} />
                </div>
              </div>
              <span
                style={{
                  fontSize: 11,
                  color: 'var(--text-secondary)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxWidth: 64,
                }}
              >
                {user?.name.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="স্টোরি ভিউয়ার"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(20,18,28,0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
          }}
          onClick={() => setActiveStory(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 320,
              height: 560,
              borderRadius: 'var(--radius-lg)',
              background: getColor(activeStory.color, 'light'),
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ position: 'absolute', top: 8, left: 8, right: 8, height: 3, background: 'rgba(0,0,0,0.15)', borderRadius: 2 }}>
              <div style={{ width: '100%', height: '100%', background: getColor(activeStory.color, 'base'), borderRadius: 2 }} />
            </div>
            <div style={{ position: 'absolute', top: 18, left: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar user={getUserById(activeStory.userId)} size={32} />
              <span style={{ color: getColor(activeStory.color, 'deep'), fontWeight: 600, fontSize: 13 }}>
                {getUserById(activeStory.userId)?.name}
              </span>
            </div>
            <button
              onClick={() => setActiveStory(null)}
              aria-label="বন্ধ করো"
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                background: 'rgba(0,0,0,0.2)',
                border: 'none',
                borderRadius: '50%',
                width: 30,
                height: 30,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: getColor(activeStory.color, 'deep'),
              }}
            >
              <X size={16} />
            </button>
            <p style={{ color: getColor(activeStory.color, 'deep'), fontSize: 14, padding: '0 24px', textAlign: 'center' }}>
              {getUserById(activeStory.userId)?.name} এর স্টোরি — ডেমো প্রিভিউ
            </p>
          </div>
        </div>
      )}
    </>
  );
}
