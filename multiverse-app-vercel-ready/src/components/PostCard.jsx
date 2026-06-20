import { useState } from 'react';
import {
  MessageCircle, Share2, Bookmark, BadgeCheck, Image as ImageIcon, Palette, Music,
  MoreHorizontal, Pencil, Trash2, Flag, Check,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Avatar from './Avatar';
import MoodPicker from './MoodPicker';
import PollCard from './PollCard';
import { useApp } from '../context/AppContext';
import { timeAgo, formatCount } from '../utils/format';
import { getColor } from '../data/colors';
import { moods, premiumMoods } from '../data/content';

const mediaIconMap = { Image: ImageIcon, Palette, Music };
const allMoods = [...moods, ...premiumMoods];

export default function PostCard({ post }) {
  const {
    react, myReactions, addComment, toggleSave, savedPosts, sharePost,
    getPerson, currentUser, editPost, deletePost, reportPost, polls,
  } = useApp();
  const navigate = useNavigate();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(post.content);
  const [showReport, setShowReport] = useState(false);
  const [reported, setReported] = useState(false);

  const author = getPerson(post.userId);
  if (!author) return null;
  const isMine = author.id === currentUser.id;
  const poll = post.type === 'poll' ? polls.find((p) => p.postId === post.id) : null;

  const totalReactions = Object.values(post.reactions).reduce((a, b) => a + b, 0);
  const isSaved = savedPosts.includes(post.id);
  const activeMood = myReactions[post.id];

  const topMoods = allMoods
    .map((m) => ({ ...m, count: post.reactions[m.key] || 0 }))
    .filter((m) => m.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  const handleComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText.trim());
    setCommentText('');
  };

  const handleSaveEdit = () => {
    if (!editText.trim()) return;
    editPost(post.id, editText.trim());
    setEditing(false);
  };

  const handleReport = (reason) => {
    reportPost(post.id, reason);
    setReported(true);
    setShowReport(false);
  };

  const renderContent = (text) => {
    if (!text) return null;
    const parts = text.split(/(#[\u0980-\u09FFA-Za-z0-9_]+)/g);
    return parts.map((part, i) =>
      part.startsWith('#') ? (
        <span key={i} style={{ color: getColor('purple', 'base'), fontWeight: 600, cursor: 'pointer' }}>
          {part}
        </span>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  const MediaIcon = post.media ? mediaIconMap[post.media.icon] || ImageIcon : null;

  return (
    <article
      style={{
        background: 'var(--bg-surface)',
        border: author.premium ? `1px solid ${getColor('amber', 'base')}55` : '1px solid var(--border-soft)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        boxShadow: author.premium ? `0 0 0 1px ${getColor('amber', 'light')}` : 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px 10px' }}>
        <button
          onClick={() => navigate(isMine ? '/profile' : `/u/${author.id}`)}
          style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
        >
          <Avatar user={author} size={40} ring={author.premium} />
        </button>
        <div style={{ minWidth: 0, flex: 1 }}>
          <button
            onClick={() => navigate(isMine ? '/profile' : `/u/${author.id}`)}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: 4 }}
          >
            <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>{author.name}</span>
            {author.verified && <BadgeCheck size={14} color={getColor('blue', 'base')} fill={getColor('blue', 'light')} />}
          </button>
          <p style={{ margin: 0, fontSize: 12, color: 'var(--text-tertiary)' }}>
            {timeAgo(post.timestamp)} {post.edited && '· এডিট করা হয়েছে'}
          </p>
        </div>

        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setMenuOpen((m) => !m)}
            aria-label="আরও অপশন"
            style={{ background: 'transparent', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', padding: 6 }}
          >
            <MoreHorizontal size={18} />
          </button>
          {menuOpen && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: '110%',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-soft)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-card)',
                minWidth: 160,
                zIndex: 15,
                overflow: 'hidden',
              }}
            >
              {isMine ? (
                <>
                  <MenuItem icon={Pencil} label="এডিট করো" onClick={() => { setEditing(true); setMenuOpen(false); }} />
                  <MenuItem icon={Trash2} label="ডিলিট করো" danger onClick={() => { deletePost(post.id); setMenuOpen(false); }} />
                </>
              ) : (
                <MenuItem icon={Flag} label="রিপোর্ট করো" onClick={() => { setShowReport(true); setMenuOpen(false); }} />
              )}
            </div>
          )}
        </div>
      </div>

      {editing ? (
        <div style={{ padding: '0 16px 12px' }}>
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            rows={3}
            style={{
              width: '100%',
              border: '1px solid var(--border-soft)',
              borderRadius: 'var(--radius-md)',
              padding: 10,
              fontSize: 14,
              fontFamily: 'inherit',
              background: 'var(--bg-base)',
              color: 'var(--text-primary)',
              resize: 'vertical',
            }}
          />
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button onClick={handleSaveEdit} style={{ background: getColor('purple', 'base'), color: 'white', border: 'none', borderRadius: 'var(--radius-pill)', padding: '6px 14px', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>
              সেভ করো
            </button>
            <button onClick={() => setEditing(false)} style={{ background: 'transparent', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius-pill)', padding: '6px 14px', fontSize: 12.5, cursor: 'pointer', color: 'var(--text-secondary)' }}>
              বাতিল
            </button>
          </div>
        </div>
      ) : (
        post.content && (
          <p style={{ margin: '0 16px 12px', fontSize: 14, lineHeight: 1.6, color: 'var(--text-primary)' }}>
            {renderContent(post.content)}
          </p>
        )
      )}

      {poll && <div style={{ margin: '0 16px 12px' }}><PollCard poll={poll} /></div>}

      {post.media && (
        <div
          style={{
            height: 280,
            background: getColor(post.media.color, 'light'),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MediaIcon size={40} color={getColor(post.media.color, 'deep')} strokeWidth={1.5} />
        </div>
      )}

      {showReport && (
        <div style={{ padding: '10px 16px', background: getColor('coral', 'light'), display: 'flex', flexDirection: 'column', gap: 6 }}>
          <p style={{ fontSize: 12.5, fontWeight: 700, color: getColor('coral', 'deep'), margin: 0 }}>কেন রিপোর্ট করছ?</p>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['স্প্যাম', 'অপ্রাসঙ্গিক', 'হয়রানি', 'ভুয়া তথ্য'].map((r) => (
              <button
                key={r}
                onClick={() => handleReport(r)}
                style={{ background: 'var(--bg-surface)', border: 'none', borderRadius: 'var(--radius-pill)', padding: '5px 10px', fontSize: 11.5, cursor: 'pointer', color: getColor('coral', 'deep') }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}
      {reported && (
        <p style={{ fontSize: 12, color: getColor('teal', 'deep'), background: getColor('teal', 'light'), margin: 0, padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Check size={13} /> রিপোর্ট পাঠানো হয়েছে, আমরা দেখছি
        </p>
      )}

      {totalReactions > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '12px 16px 0' }}>
          <div style={{ display: 'flex' }}>
            {topMoods.map((m, i) => (
              <span
                key={m.key}
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  background: getColor(m.color, 'light'),
                  color: getColor(m.color, 'deep'),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 10,
                  marginLeft: i === 0 ? 0 : -6,
                  border: '1.5px solid var(--bg-surface)',
                }}
              >
                {m.label[0]}
              </span>
            ))}
          </div>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{formatCount(totalReactions)}</span>
        </div>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 16px 14px',
          marginTop: 4,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <MoodPicker postId={post.id} activeMood={activeMood} onReact={react} />

          <button
            onClick={() => setShowComments((s) => !s)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: 13,
              fontWeight: 600,
              padding: '6px 12px',
              cursor: 'pointer',
              borderRadius: 'var(--radius-pill)',
            }}
          >
            <MessageCircle size={16} />
            {post.comments.length > 0 ? formatCount(post.comments.length) : 'মন্তব্য'}
          </button>

          <button
            onClick={() => sharePost(post.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: 13,
              fontWeight: 600,
              padding: '6px 12px',
              cursor: 'pointer',
              borderRadius: 'var(--radius-pill)',
            }}
          >
            <Share2 size={16} />
            {post.shares > 0 ? formatCount(post.shares) : 'শেয়ার'}
          </button>
        </div>

        <button
          onClick={() => toggleSave(post.id)}
          aria-label="পোস্ট সেভ করো"
          style={{
            background: 'transparent',
            border: 'none',
            color: isSaved ? getColor('amber', 'base') : 'var(--text-tertiary)',
            cursor: 'pointer',
            padding: 6,
            display: 'flex',
          }}
        >
          <Bookmark size={18} fill={isSaved ? getColor('amber', 'base') : 'none'} />
        </button>
      </div>

      {showComments && (
        <div style={{ borderTop: '1px solid var(--border-soft)', padding: '12px 16px', background: 'var(--bg-sunken)' }}>
          {post.comments.map((c) => {
            const cu = getPerson(c.userId);
            return (
              <div key={c.id} style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <Avatar user={cu} size={28} />
                <div
                  style={{
                    background: 'var(--bg-surface)',
                    borderRadius: 'var(--radius-md)',
                    padding: '6px 12px',
                    fontSize: 13,
                  }}
                >
                  <span style={{ fontWeight: 600, marginRight: 6 }}>{cu?.name}</span>
                  {c.text}
                </div>
              </div>
            );
          })}
          {post.comments.length === 0 && (
            <p style={{ fontSize: 13, color: 'var(--text-tertiary)', margin: '0 0 10px' }}>
              এখনো কোনো মন্তব্য নেই — প্রথম মন্তব্যটা তুমি করো
            </p>
          )}
          <form onSubmit={handleComment} style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="মন্তব্য লেখো..."
              style={{
                flex: 1,
                border: '1px solid var(--border-soft)',
                borderRadius: 'var(--radius-pill)',
                padding: '8px 14px',
                fontSize: 13,
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
              }}
            />
            <button
              type="submit"
              style={{
                background: getColor('purple', 'base'),
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-pill)',
                padding: '8px 16px',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              পাঠাও
            </button>
          </form>
        </div>
      )}
    </article>
  );
}

function MenuItem({ icon: Icon, label, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        width: '100%',
        padding: '10px 14px',
        background: 'transparent',
        border: 'none',
        fontSize: 13,
        color: danger ? getColor('coral', 'base') : 'var(--text-primary)',
        cursor: 'pointer',
        textAlign: 'left',
      }}
    >
      <Icon size={15} />
      {label}
    </button>
  );
}
