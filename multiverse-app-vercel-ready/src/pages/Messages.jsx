import { useState } from 'react';
import { Send, Sparkles, Loader2 } from 'lucide-react';
import Avatar from '../components/Avatar';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { timeAgo } from '../utils/format';
import { generateSmartReplies } from '../utils/ai';

const quickEmojis = ['❤️', '😂', '👍', '😮', '😢'];

export default function Messages() {
  const { conversations, sendMessage, reactToMessage, getPerson, featureFlags } = useApp();
  const [activeId, setActiveId] = useState(conversations[0]?.id);
  const [text, setText] = useState('');
  const [reactingTo, setReactingTo] = useState(null);
  const [smartReplies, setSmartReplies] = useState([]);
  const [loadingReplies, setLoadingReplies] = useState(false);

  const active = conversations.find((c) => c.id === activeId);
  const activeUser = active ? getPerson(active.userId) : null;
  const lastMsg = active?.messages[active.messages.length - 1];

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim() || !active) return;
    sendMessage(active.id, text.trim());
    setText('');
    setSmartReplies([]);
  };

  const handleSmartReply = async () => {
    if (!lastMsg || lastMsg.fromMe) return;
    setLoadingReplies(true);
    try {
      const replies = await generateSmartReplies(lastMsg.text);
      setSmartReplies(replies);
    } catch {
      setSmartReplies([]);
    } finally {
      setLoadingReplies(false);
    }
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '280px minmax(0,1fr)',
        height: 'calc(100vh - 160px)',
        minHeight: 480,
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-soft)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
      }}
      className="mv-msg-grid"
    >
      <div style={{ borderRight: '1px solid var(--border-soft)', overflowY: 'auto' }}>
        <p style={{ fontSize: 15, fontWeight: 700, padding: '16px 16px 8px', margin: 0 }}>মেসেজ</p>
        {conversations.map((conv) => {
          const u = getPerson(conv.userId);
          const last = conv.messages[conv.messages.length - 1];
          const isActive = conv.id === activeId;
          return (
            <button
              key={conv.id}
              onClick={() => { setActiveId(conv.id); setSmartReplies([]); }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 16px',
                background: isActive ? 'var(--bg-sunken)' : 'transparent',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <Avatar user={u} size={42} ring={u?.premium} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <p style={{ fontSize: 13.5, fontWeight: 600, margin: 0 }}>{u?.name}</p>
                <p
                  style={{
                    fontSize: 12,
                    color: 'var(--text-tertiary)',
                    margin: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {last?.fromMe ? 'তুমি: ' : ''}{last?.text}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {active && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', borderBottom: '1px solid var(--border-soft)' }}>
              <Avatar user={activeUser} size={36} ring={activeUser?.premium} />
              <span style={{ fontWeight: 700, fontSize: 14 }}>{activeUser?.name}</span>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {active.messages.map((m) => (
                <div
                  key={m.id}
                  style={{ alignSelf: m.fromMe ? 'flex-end' : 'flex-start', maxWidth: '70%', position: 'relative' }}
                  onMouseEnter={() => setReactingTo(m.id)}
                  onMouseLeave={() => setReactingTo((id) => (id === m.id ? null : id))}
                >
                  <div
                    style={{
                      background: m.fromMe ? getColor('purple', 'base') : 'var(--bg-sunken)',
                      color: m.fromMe ? 'white' : 'var(--text-primary)',
                      padding: '9px 14px',
                      borderRadius: 'var(--radius-md)',
                      fontSize: 13.5,
                      lineHeight: 1.5,
                      position: 'relative',
                    }}
                  >
                    {m.text}
                    {m.reactions?.mine && (
                      <span
                        style={{
                          position: 'absolute',
                          bottom: -10,
                          right: m.fromMe ? 'auto' : -6,
                          left: m.fromMe ? -6 : 'auto',
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-soft)',
                          borderRadius: '50%',
                          fontSize: 12,
                          width: 20,
                          height: 20,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {m.reactions.mine}
                      </span>
                    )}
                  </div>

                  {reactingTo === m.id && (
                    <div
                      style={{
                        position: 'absolute',
                        top: -34,
                        left: m.fromMe ? 'auto' : 0,
                        right: m.fromMe ? 0 : 'auto',
                        display: 'flex',
                        gap: 2,
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-soft)',
                        borderRadius: 'var(--radius-pill)',
                        padding: '3px 6px',
                        boxShadow: 'var(--shadow-card)',
                        zIndex: 5,
                      }}
                    >
                      {quickEmojis.map((emo) => (
                        <button
                          key={emo}
                          onClick={() => reactToMessage(active.id, m.id, emo)}
                          style={{ background: 'transparent', border: 'none', fontSize: 14, cursor: 'pointer', padding: 2 }}
                        >
                          {emo}
                        </button>
                      ))}
                    </div>
                  )}

                  <p
                    style={{
                      fontSize: 10.5,
                      color: 'var(--text-tertiary)',
                      margin: '4px 4px 0',
                      textAlign: m.fromMe ? 'right' : 'left',
                    }}
                  >
                    {timeAgo(m.timestamp)}
                  </p>
                </div>
              ))}
            </div>

            {featureFlags.aiTools && lastMsg && !lastMsg.fromMe && (
              <div style={{ padding: '0 14px 8px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {smartReplies.length === 0 ? (
                  <button
                    onClick={handleSmartReply}
                    disabled={loadingReplies}
                    style={{
                      alignSelf: 'flex-start',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      background: getColor('purple', 'light'),
                      color: getColor('purple', 'deep'),
                      border: 'none',
                      borderRadius: 'var(--radius-pill)',
                      padding: '6px 12px',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {loadingReplies ? <Loader2 size={13} className="mv-spin" /> : <Sparkles size={13} />}
                    Smart Reply সাজেস্ট করো
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {smartReplies.map((r, i) => (
                      <button
                        key={i}
                        onClick={() => { sendMessage(active.id, r); setSmartReplies([]); }}
                        style={{
                          background: 'var(--bg-sunken)',
                          border: '1px solid var(--border-soft)',
                          borderRadius: 'var(--radius-pill)',
                          padding: '6px 12px',
                          fontSize: 12,
                          color: 'var(--text-primary)',
                          cursor: 'pointer',
                        }}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleSend} style={{ display: 'flex', gap: 8, padding: 14, borderTop: '1px solid var(--border-soft)' }}>
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="মেসেজ লেখো..."
                style={{
                  flex: 1,
                  border: '1px solid var(--border-soft)',
                  borderRadius: 'var(--radius-pill)',
                  padding: '10px 16px',
                  fontSize: 13.5,
                  background: 'var(--bg-base)',
                  color: 'var(--text-primary)',
                }}
              />
              <button
                type="submit"
                aria-label="পাঠাও"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: getColor('purple', 'base'),
                  border: 'none',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <Send size={16} />
              </button>
            </form>
          </>
        )}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .mv-msg-grid { grid-template-columns: minmax(0,1fr) !important; }
        }
        .mv-spin { animation: mv-spin 0.8s linear infinite; }
        @keyframes mv-spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
