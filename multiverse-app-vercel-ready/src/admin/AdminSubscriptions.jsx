import { Crown, BadgeCheck } from 'lucide-react';
import Avatar from '../components/Avatar';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { formatCount } from '../utils/format';

export default function AdminSubscriptions() {
  const { directory, isPremium, currentUser, premiumPlan } = useApp();

  const subscribers = [...directory.filter((u) => u.premium), ...(isPremium ? [currentUser] : [])];
  const revenue = subscribers.length * premiumPlan.monthlyPrice;

  return (
    <div>
      <h1 style={{ fontSize: 22, marginBottom: 4 }}>সাবস্ক্রিপশন ম্যানেজমেন্ট</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 18 }}>
        Multiverse+ সাবস্ক্রাইবার ও আয়ের ওভারভিউ
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 22 }}>
        <div style={{ background: getColor('amber', 'light'), borderRadius: 'var(--radius-lg)', padding: 18 }}>
          <Crown size={18} color={getColor('amber', 'deep')} style={{ marginBottom: 8 }} />
          <p style={{ fontSize: 22, fontWeight: 700, margin: 0, color: getColor('amber', 'deep') }}>{subscribers.length}</p>
          <p style={{ fontSize: 12, color: getColor('amber', 'dark'), margin: 0 }}>সক্রিয় সাবস্ক্রাইবার</p>
        </div>
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius-lg)', padding: 18 }}>
          <p style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>৳{formatCount(revenue)}</p>
          <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: 0 }}>মাসিক আয়</p>
        </div>
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius-lg)', padding: 18 }}>
          <p style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>৳{premiumPlan.monthlyPrice}</p>
          <p style={{ fontSize: 12, color: 'var(--text-tertiary)', margin: 0 }}>মাসিক প্ল্যান প্রাইস</p>
        </div>
      </div>

      <p style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>সাবস্ক্রাইবার লিস্ট</p>
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-soft)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        {subscribers.length === 0 ? (
          <p style={{ padding: 20, fontSize: 13, color: 'var(--text-tertiary)', textAlign: 'center' }}>এখনো কোনো প্রিমিয়াম সাবস্ক্রাইবার নেই</p>
        ) : (
          subscribers.map((u, i) => (
            <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderBottom: i < subscribers.length - 1 ? '1px solid var(--border-soft)' : 'none' }}>
              <Avatar user={u} size={36} ring />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13.5, fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
                  {u.name} {u.verified && <BadgeCheck size={13} color={getColor('blue', 'base')} />}
                </p>
                <p style={{ fontSize: 11.5, color: 'var(--text-tertiary)', margin: 0 }}>@{u.handle}</p>
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, color: getColor('amber', 'deep') }}>৳{premiumPlan.monthlyPrice}/মাস</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
