import { Bookmark } from 'lucide-react';
import PostCard from '../components/PostCard';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';

export default function Saved() {
  const { posts, savedPosts } = useApp();
  const saved = posts.filter((p) => savedPosts.includes(p.id));

  return (
    <div>
      <h2 style={{ fontSize: 20, marginBottom: 16 }}>সেভড পোস্ট</h2>
      {saved.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-soft)',
            borderRadius: 'var(--radius-lg)',
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: getColor('amber', 'light'),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 14px',
            }}
          >
            <Bookmark size={24} color={getColor('amber', 'deep')} />
          </div>
          <p style={{ fontWeight: 600, fontSize: 15, margin: '0 0 4px' }}>এখনো কিছু সেভ করোনি</p>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>
            ফিডে কোনো পোস্ট পছন্দ হলে বুকমার্ক আইকনে চাপ দিয়ে সেভ করো
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {saved.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
