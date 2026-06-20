import { Users, FileText, Users2, Flag, TrendingUp, Crown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { communities } from '../data/content';
import { formatCount } from '../utils/format';

export default function AdminDashboard() {
  const { posts, directory, reports, isPremium, premiumPlan } = useApp();

  const totalUsers = directory.length + 1;
  const premiumUsers = directory.filter((u) => u.premium).length + (isPremium ? 1 : 0);
  const pendingReports = reports.filter((r) => r.status === 'pending').length;
  const monthlyRevenue = premiumUsers * premiumPlan.monthlyPrice;

  const stats = [
    { label: 'মোট ইউজার', value: totalUsers, icon: Users, color: 'purple' },
    { label: 'মোট পোস্ট', value: posts.length, icon: FileText, color: 'teal' },
    { label: 'কমিউনিটি', value: communities.length, icon: Users2, color: 'amber' },
    { label: 'পেন্ডিং রিপোর্ট', value: pendingReports, icon: Flag, color: 'coral' },
  ];

  return (
    <div>
      <h1 style={{ fontSize: 22, marginBottom: 4 }}>ড্যাশবোর্ড</h1>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 22 }}>
        Multiverse প্লাটফর্মের সামগ্রিক অবস্থা
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 24 }}>
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-soft)',
              borderRadius: 'var(--radius-lg)',
              padding: 18,
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--radius-md)',
                background: getColor(s.color, 'light'),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 10,
              }}
            >
              <s.icon size={18} color={getColor(s.color, 'deep')} />
            </div>
            <p style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{formatCount(s.value)}</p>
            <p style={{ fontSize: 12.5, color: 'var(--text-tertiary)', margin: '2px 0 0' }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }} className="mv-admin-dash-grid">
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-soft)',
            borderRadius: 'var(--radius-lg)',
            padding: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <TrendingUp size={16} color={getColor('teal', 'base')} />
            <p style={{ fontWeight: 700, fontSize: 14, margin: 0 }}>সাপ্তাহিক এনগেজমেন্ট (ডেমো)</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 120 }}>
            {[40, 65, 50, 80, 70, 95, 60].map((h, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div
                  style={{
                    width: '100%',
                    height: `${h}%`,
                    background: getColor('purple', 'base'),
                    borderRadius: 4,
                    opacity: 0.85,
                  }}
                />
                <span style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>
                  {['শনি', 'রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            background: getColor('amber', 'light'),
            border: 'none',
            borderRadius: 'var(--radius-lg)',
            padding: 20,
          }}
        >
          <Crown size={20} color={getColor('amber', 'deep')} style={{ marginBottom: 8 }} />
          <p style={{ fontSize: 12.5, color: getColor('amber', 'dark'), margin: '0 0 4px' }}>আনুমানিক মাসিক আয়</p>
          <p style={{ fontSize: 24, fontWeight: 800, color: getColor('amber', 'deep'), margin: '0 0 8px' }}>
            ৳{formatCount(monthlyRevenue)}
          </p>
          <p style={{ fontSize: 12, color: getColor('amber', 'dark'), margin: 0 }}>
            {premiumUsers} জন Premium সাবস্ক্রাইবার · প্রতি জন ৳{premiumPlan.monthlyPrice}/মাস
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .mv-admin-dash-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
