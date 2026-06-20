import { useState } from 'react';
import { Grid3x3, Settings, BadgeCheck, Crown, Users, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Avatar from '../components/Avatar';
import PostCard from '../components/PostCard';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { formatCount } from '../utils/format';

export default function Profile() {
  const { posts, following, currentUser, updateProfile, isPremium, directory } = useApp();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState(currentUser.bio);
  const [showFollowing, setShowFollowing] = useState(false);

  const myPosts = posts.filter((p) => p.userId === currentUser.id);
  const followingPeople = directory.filter((u) => following.includes(u.id));
  const accentColor = currentUser.accentColor;

  const handleSaveBio = () => {
    updateProfile({ bio });
    setEditing(false);
  };

  return (
    <div>
      <div
        style={{
          height: 120,
          borderRadius: 'var(--radius-lg)',
          background: accentColor
            ? `linear-gradient(135deg, ${getColor(accentColor, 'base')}, ${getColor('amber', 'base')})`
            : `linear-gradient(135deg, ${getColor('coral', 'base')}, ${getColor('amber', 'base')})`,
          marginBottom: -40,
        }}
      />
      <div style={{ padding: '0 4px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ border: '4px solid var(--bg-base)', borderRadius: '50%', display: 'inline-flex' }}>
            <Avatar user={currentUser} size={84} ring={isPremium} />
          </div>
          <button
            onClick={() => setEditing((e) => !e)}
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-soft)',
              borderRadius: 'var(--radius-pill)',
              padding: '8px 16px',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              marginBottom: 4,
            }}
          >
            <Settings size={14} />
            {editing ? 'বন্ধ করো' : 'প্রোফাইল এডিট করো'}
          </button>
        </div>

        <div style={{ marginTop: 12 }}>
          <h2 style={{ fontSize: 20, display: 'flex', alignItems: 'center', gap: 6 }}>
            {currentUser.name}
            {currentUser.verified && <BadgeCheck size={17} color={getColor('blue', 'base')} fill={getColor('blue', 'light')} />}
          </h2>
          <p style={{ fontSize: 13, color: 'var(--text-tertiary)', margin: '2px 0 10px' }}>@{currentUser.handle}</p>

          {!isPremium && (
            <button
              onClick={() => navigate('/premium')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: getColor('amber', 'light'),
                color: getColor('amber', 'deep'),
                border: 'none',
                borderRadius: 'var(--radius-pill)',
                padding: '6px 12px',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
                marginBottom: 12,
              }}
            >
              <Crown size={13} /> Multiverse+ নিয়ে প্রোফাইল আলাদা করো
            </button>
          )}

          {editing ? (
            <div>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={2}
                style={{
                  width: '100%',
                  border: '1px solid var(--border-soft)',
                  borderRadius: 'var(--radius-md)',
                  padding: 10,
                  fontSize: 13.5,
                  fontFamily: 'inherit',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  resize: 'vertical',
                  marginBottom: 8,
                }}
              />
              <button
                onClick={handleSaveBio}
                style={{ background: getColor('purple', 'base'), color: 'white', border: 'none', borderRadius: 'var(--radius-pill)', padding: '6px 16px', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}
              >
                সেভ করো
              </button>
            </div>
          ) : (
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: '0 0 14px' }}>{currentUser.bio}</p>
          )}

          <div style={{ display: 'flex', gap: 20, marginTop: 14, marginBottom: 18 }}>
            <Stat label="পোস্ট" value={myPosts.length} />
            <Stat label="ফলোয়ার" value={currentUser.followers} />
            <button onClick={() => setShowFollowing((s) => !s)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left' }}>
              <Stat label="ফলোয়িং" value={following.length} />
            </button>
          </div>

          {showFollowing && (
            <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius-lg)', padding: 12, marginBottom: 18 }}>
              <p style={{ fontSize: 12.5, fontWeight: 700, margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Users size={14} /> তুমি যাদের ফলো করছ
              </p>
              {followingPeople.length === 0 ? (
                <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: 0 }}>এখনো কাউকে ফলো করোনি</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {followingPeople.map((u) => (
                    <button
                      key={u.id}
                      onClick={() => navigate(`/u/${u.id}`)}
                      style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left' }}
                    >
                      <Avatar user={u} size={28} ring={u.premium} />
                      <span style={{ fontSize: 12.5, color: 'var(--text-primary)' }}>{u.name}</span>
                      <UserCheck size={13} color={getColor('teal', 'base')} style={{ marginLeft: 'auto' }} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 4px', borderTop: '1px solid var(--border-soft)', borderBottom: '1px solid var(--border-soft)', marginBottom: 16 }}>
        <Grid3x3 size={16} color={getColor('purple', 'base')} />
        <span style={{ fontSize: 13, fontWeight: 700, color: getColor('purple', 'deep') }}>তোমার পোস্ট</span>
      </div>

      {myPosts.length === 0 ? (
        <p style={{ fontSize: 13, color: 'var(--text-tertiary)', textAlign: 'center', padding: '40px 0' }}>
          এখনো কোনো পোস্ট করোনি — হোম ফিডে গিয়ে প্রথম পোস্টটা করো!
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {myPosts.map((post) => (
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
