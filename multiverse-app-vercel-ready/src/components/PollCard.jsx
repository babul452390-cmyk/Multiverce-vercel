import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';

export default function PollCard({ poll }) {
  const { voteOnPoll, currentUser } = useApp();
  const myVote = poll.votedBy[currentUser.id];
  const totalVotes = poll.options.reduce((sum, o) => sum + o.votes, 0);

  return (
    <div
      style={{
        border: '1px solid var(--border-soft)',
        borderRadius: 'var(--radius-md)',
        padding: 12,
        background: 'var(--bg-sunken)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <p style={{ fontSize: 13.5, fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>{poll.question}</p>
      {poll.options.map((opt) => {
        const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
        const isMyVote = myVote === opt.id;
        return (
          <button
            key={opt.id}
            onClick={() => voteOnPoll(poll.id, opt.id)}
            disabled={!!myVote}
            style={{
              position: 'relative',
              textAlign: 'left',
              border: isMyVote ? `1.5px solid ${getColor('purple', 'base')}` : '1px solid var(--border-soft)',
              borderRadius: 'var(--radius-sm)',
              padding: '8px 12px',
              background: 'var(--bg-surface)',
              cursor: myVote ? 'default' : 'pointer',
              overflow: 'hidden',
            }}
          >
            {myVote && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: `${pct}%`,
                  background: getColor('purple', 'light'),
                  zIndex: 0,
                  transition: 'width 0.3s ease',
                }}
              />
            )}
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-primary)', fontWeight: isMyVote ? 700 : 500 }}>
              <span>{opt.text}</span>
              {myVote && <span>{pct}%</span>}
            </div>
          </button>
        );
      })}
      <p style={{ fontSize: 11.5, color: 'var(--text-tertiary)', margin: 0 }}>
        {totalVotes} জন ভোট দিয়েছে {!myVote && '· ভোট দিতে একটা অপশন বাছাই করো'}
      </p>
    </div>
  );
}
