import { useParams, useNavigate } from 'react-router-dom';
import { BadgeCheck, UserPlus, UserCheck, UserX, MessageCircle, ArrowLeft } from 'lucide-react';
import Avatar from '../components/Avatar';
import PostCard from '../components/PostCard';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { formatCount } from '../utils/format';

export default function PublicProfile() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { getPerson, posts, following, toggleFollow, blockedUsers, toggleBlock, currentUser } = useApp();

  const person = getPerson(userId);

  if (!person) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 0' }}>
        <p style={{ color: 'var(--text-secondary)' }}>এই ইউজার খুঁজে পাওয়া যায়নি।</p>
      </div>
    );
  }

  if (person.id === currentUser.id) {
    navigate('/profile');
    return null;
  }

  const isFollowing = following.includes(person.id);
  const isBlocked = blockedUsers.includes(person.id);
  const theirPosts = posts.filter((p) => p.userId === person.id);

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', marginBottom: 12, fontSize: 13 }}
      >
        <ArrowLeft size={16} /> ফিরে যাও
      </button>

      <div
        style={{
          height: 110,
          borderRadius: 'var(--radius-lg)',
          background: `linear-gradient(135deg, ${getColor(person.avatarColor, 'base')}, ${getColor('amber', 'base')})`,
          marginBottom: -36,
        }}
      />
      <div style={{ padding: '0 4px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ border: '4px solid var(--bg-base)', borderRadius: '50%', display: 'inline-flex' }}>
            <Avatar user={person} size={76} ring={person.premium} />
          </div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
            <button
              onClick={() => navigate('/messages')}
              aria-label="মেসেজ পাঠাও"
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                border: '1px solid var(--border-soft)',
                background: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <MessageCircle size={16} />
            </button>
            <button
              onClick={() => toggleFollow(person.id)}
              style={{
                padding: '8px 16px',
                borderRadius: 'var(--radius-pill)',
                border: isFollowing ? '1px solid var(--border-mid)' : 'none',
                background: isFollowing ? 'transparent' : getColor('purple', 'base'),
                color: isFollowing ? 'var(--text-secondary)' : 'white',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              {isFollowing ? <UserCheck size={15} /> : <UserPlus size={15} />}
              {isFollowing ? 'ফলো করছ' : 'ফলো করো'}
            </button>
          </div>
        </div>

        <div style={{ marginTop: 10 }}>
          <h2 style={{ fontSize: 19, display: 'flex', alignItems: 'center', gap: 6 }}>
            {person.name}
            {person.verified && <BadgeCheck size={16} color={getColor('blue', 'base')} fill={getColor('blue', 'light')} />}
          </h2>
          <p style={{ fontSize: 13, color: 'var(--text-tertiary)', margin: '2px 0 8px' }}>@{person.handle}</p>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: '0 0 14px' }}>{person.bio}</p>

          <div style={{ display: 'flex', gap: 20, marginBottom: 16 }}>
            <Stat label="পোস্ট" value={theirPosts.length} />
            <Stat label="ফলোয়ার" value={person.followers} />
            <Stat label="ফলোয়িং" value={person.following} />
          </div>

          <button
            onClick={() => toggleBlock(person.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'transparent',
              border: 'none',
              color: isBlocked ? getColor('teal', 'base') : getColor('coral', 'base'),
              fontSize: 12.5,
              fontWeight: 600,
              cursor: 'pointer',
              padding: 0,
              marginBottom: 16,
            }}
          >
            <UserX size={14} />
            {isBlocked ? 'আনব্লক করো' : 'ব্লক করো'}
          </button>
        </div>
      </div>

      {isBlocked ? (
        <p style={{ fontSize: 13, color: 'var(--text-tertiary)', textAlign: 'center', padding: '30px 0' }}>
          তুমি এই ইউজারকে ব্লক করেছ — তাদের পোস্ট দেখাবে না।
        </p>
      ) : theirPosts.length === 0 ? (
        <p style={{ fontSize: 13, color: 'var(--text-tertiary)', textAlign: 'center', padding: '30px 0' }}>
          এই ইউজার এখনো কোনো পোস্ট করেনি।
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {theirPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <p style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{formatCount(value)}</p>
      <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: 0 }}>{label}</p>
    </div>
  );
}
