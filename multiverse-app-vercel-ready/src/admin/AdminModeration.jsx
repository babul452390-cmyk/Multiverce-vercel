import { Flag, Check, Trash2, Clock } from 'lucide-react';
import Avatar from '../components/Avatar';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { timeAgo } from '../utils/format';

export default function AdminModeration() {
  const { reports, posts, getPerson, resolveReport } = useApp();

  return (
    <div>
      <h1 style={{ fontSize: 22, marginBottom: 4 }}>কনটেন্ট মডারেশন</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 18 }}>
        রিপোর্ট হওয়া পোস্ট রিভিউ করো এবং সিদ্ধান্ত নাও
      </p>

      {reports.length === 0 ? (
        <p style={{ fontSize: 13, color: 'var(--text-tertiary)', textAlign: 'center', padding: '40px 0' }}>
          কোনো রিপোর্ট নেই — সবকিছু পরিষ্কার ✨
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {reports.map((r) => {
            const post = posts.find((p) => p.id === r.postId);
            const reporter = getPerson(r.reportedBy);
            const author = post ? getPerson(post.userId) : null;

            return (
              <div
                key={r.id}
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-soft)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 16,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Flag size={15} color={getColor('coral', 'base')} />
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{r.reason}</span>
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '3px 9px',
                      borderRadius: 'var(--radius-pill)',
                      background:
                        r.status === 'pending' ? getColor('amber', 'light') : r.status === 'removed' ? getColor('coral', 'light') : getColor('teal', 'light'),
                      color:
                        r.status === 'pending' ? getColor('amber', 'deep') : r.status === 'removed' ? getColor('coral', 'deep') : getColor('teal', 'deep'),
                    }}
                  >
                    {r.status === 'pending' ? 'পেন্ডিং' : r.status === 'removed' ? 'রিমুভ করা হয়েছে' : 'অনুমোদিত'}
                  </span>
                </div>

                <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Clock size={12} /> {timeAgo(r.timestamp)} · রিপোর্টকারী: {reporter?.name || 'অজানা'}
                </p>

                {post ? (
                  <div style={{ background: 'var(--bg-sunken)', borderRadius: 'var(--radius-md)', padding: 12, marginBottom: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <Avatar user={author} size={26} />
                      <span style={{ fontSize: 12.5, fontWeight: 600 }}>{author?.name}</span>
                    </div>
                    <p style={{ fontSize: 13, margin: 0, color: 'var(--text-primary)' }}>{post.content}</p>
                  </div>
                ) : (
                  <p style={{ fontSize: 12.5, color: 'var(--text-tertiary)', marginBottom: 12 }}>(পোস্টটি আগেই ডিলিট হয়ে গেছে)</p>
                )}

                {r.status === 'pending' && (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={() => resolveReport(r.id, 'approved')}
                      style={{ display: 'flex', alignItems: 'center', gap: 6, background: getColor('teal', 'light'), color: getColor('teal', 'deep'), border: 'none', borderRadius: 'var(--radius-pill)', padding: '7px 14px', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}
                    >
                      <Check size={14} /> ঠিক আছে, রাখো
                    </button>
                    <button
                      onClick={() => resolveReport(r.id, 'removed')}
                      style={{ display: 'flex', alignItems: 'center', gap: 6, background: getColor('coral', 'light'), color: getColor('coral', 'deep'), border: 'none', borderRadius: 'var(--radius-pill)', padding: '7px 14px', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}
                    >
                      <Trash2 size={14} /> পোস্ট রিমুভ করো
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
