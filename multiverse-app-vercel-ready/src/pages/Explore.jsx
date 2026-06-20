import { useState } from 'react';
import { Image as ImageIcon, Palette, Music, TrendingUp, UserPlus, UserCheck, BadgeCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { formatCount } from '../utils/format';

const mediaIconMap = { Image: ImageIcon, Palette, Music };
const tags = ['#MultiverseLaunch', '#ফটোগ্রাফি', '#কোডিং', '#ভ্রমণ', '#মিউজিক', '#বইপড়া'];

export default function Explore() {
  const { posts, following, toggleFollow, directory, blockedUsers } = useApp();
  const navigate = useNavigate();
  const [activeTag, setActiveTag] = useState(tags[0]);
  const mediaPosts = posts.filter((p) => p.media);
  const visiblePeople = directory.filter((u) => !blockedUsers.includes(u.id));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <TrendingUp size={18} color={getColor('coral', 'base')} />
          <h2 style={{ fontSize: 18 }}>ট্রেন্ডিং ট্যাগ</h2>
        </div>
        <div className="scrollbar-none" style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              style={{
                flexShrink: 0,
                padding: '8px 16px',
                borderRadius: 'var(--radius-pill)',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                background: activeTag === tag ? getColor('purple', 'base') : 'var(--bg-surface)',
                color: activeTag === tag ? 'white' : 'var(--text-secondary)',
                border: activeTag === tag ? 'none' : '1px solid var(--border-soft)',
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>মিডিয়া গ্যালারি</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 10 }}>
          {mediaPosts.map((post) => {
            const Icon = mediaIconMap[post.media.icon] || ImageIcon;
            return (
              <div
                key={post.id}
                style={{
                  aspectRatio: '1',
                  borderRadius: 'var(--radius-md)',
                  background: getColor(post.media.color, 'light'),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <Icon size={28} color={getColor(post.media.color, 'deep')} strokeWidth={1.5} />
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>নতুন মানুষদের সাথে পরিচয় হও</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
          {visiblePeople.map((u) => {
            const isFollowing = following.includes(u.id);
            return (
              <div
                key={u.id}
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-soft)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 16,
                  textAlign: 'center',
                }}
              >
                <button onClick={() => navigate(`/u/${u.id}`)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', justifyContent: 'center', width: '100%', marginBottom: 8 }}>
                  <Avatar user={u} size={56} ring={u.premium} />
                </button>
                <button onClick={() => navigate(`/u/${u.id}`)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, width: '100%' }}>
                  <p style={{ fontWeight: 600, fontSize: 14, margin: 0, color: 'var(--text-primary)' }}>{u.name}</p>
                  {u.verified && <BadgeCheck size={13} color={getColor('blue', 'base')} />}
                </button>
                <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: '2px 0 8px' }}>
                  {formatCount(u.followers)} ফলোয়ার
                </p>
                <button
                  onClick={() => toggleFollow(u.id)}
                  style={{
                    width: '100%',
                    padding: '8px 0',
                    borderRadius: 'var(--radius-pill)',
                    border: isFollowing ? '1px solid var(--border-mid)' : 'none',
                    background: isFollowing ? 'transparent' : getColor('purple', 'base'),
                    color: isFollowing ? 'var(--text-secondary)' : 'white',
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  {isFollowing ? <UserCheck size={15} /> : <UserPlus size={15} />}
                  {isFollowing ? 'ফলো করছ' : 'ফলো করো'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
