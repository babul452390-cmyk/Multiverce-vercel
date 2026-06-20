import { UserPlus, Radio, Crown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Avatar from './Avatar';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { formatCount } from '../utils/format';

export default function RightRail() {
  const { following, toggleFollow, currentUser, isPremium, directory, blockedUsers } = useApp();
  const navigate = useNavigate();
  const visiblePeople = directory.filter((u) => !blockedUsers.includes(u.id));
  const suggestions = visiblePeople.filter((u) => !following.includes(u.id)).slice(0, 3);
  const liveFriends = visiblePeople.filter((u) => following.includes(u.id)).slice(0, 2);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <button
        onClick={() => navigate('/profile')}
        style={{
          borderRadius: 'var(--radius-lg)',
          background: getColor('coral', 'light'),
          padding: 16,
          textAlign: 'center',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
          <Avatar user={currentUser} size={52} ring={isPremium} />
        </div>
        <p style={{ fontSize: 14, fontWeight: 700, margin: 0, color: getColor('coral', 'deep') }}>{currentUser.name}</p>
        <p style={{ fontSize: 12, margin: '2px 0 0', color: getColor('coral', 'dark') }}>
          {formatCount(currentUser.followers)} ফলোয়ার
        </p>
      </button>

      {!isPremium && (
        <button
          onClick={() => navigate('/premium')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: getColor('purple', 'light'),
            border: 'none',
            borderRadius: 'var(--radius-lg)',
            padding: '12px 14px',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <Crown size={18} color={getColor('purple', 'deep')} />
          <div>
            <p style={{ fontSize: 12.5, fontWeight: 700, color: getColor('purple', 'deep'), margin: 0 }}>Multiverse+ নাও</p>
            <p style={{ fontSize: 11, color: getColor('purple', 'dark'), margin: 0 }}>ভেরিফায়েড ব্যাজ ও আরও পাও</p>
          </div>
        </button>
      )}

      <div>
        <p style={{ fontSize: 13, fontWeight: 700, margin: '0 4px 10px', color: 'var(--text-primary)' }}>সাজেস্টেড</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {suggestions.map((u) => (
            <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button onClick={() => navigate(`/u/${u.id}`)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}>
                <Avatar user={u} size={32} ring={u.premium} />
              </button>
              <button
                onClick={() => navigate(`/u/${u.id}`)}
                style={{ fontSize: 12.5, flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', color: 'var(--text-primary)' }}
              >
                {u.name}
              </button>
              <button
                onClick={() => toggleFollow(u.id)}
                aria-label={`${u.name} কে ফলো করো`}
                style={{
                  background: getColor('purple', 'light'),
                  border: 'none',
                  borderRadius: '50%',
                  width: 28,
                  height: 28,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: getColor('purple', 'deep'),
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <UserPlus size={14} />
              </button>
            </div>
          ))}
          {suggestions.length === 0 && (
            <p style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>তুমি সবাইকে ফলো করেছ!</p>
          )}
        </div>
      </div>

      <div style={{ borderRadius: 'var(--radius-lg)', background: getColor('teal', 'light'), padding: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <Radio size={14} color={getColor('teal', 'deep')} />
          <p style={{ fontSize: 12, fontWeight: 700, color: getColor('teal', 'deep'), margin: 0 }}>লাইভ এখন</p>
        </div>
        {liveFriends.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {liveFriends.map((u) => (
              <button key={u.id} onClick={() => navigate(`/u/${u.id}`)} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>
                <Avatar user={u} size={26} ring />
                <span style={{ fontSize: 12, color: getColor('teal', 'dark') }}>{u.name}</span>
              </button>
            ))}
          </div>
        ) : (
          <p style={{ fontSize: 11, color: getColor('teal', 'dark'), margin: 0 }}>এখন কেউ লাইভে নেই</p>
        )}
      </div>
    </div>
  );
}
