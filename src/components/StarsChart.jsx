import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#6EE7B7', '#60A5FA', '#F472B6', '#FBBF24', '#A78BFA', '#34D399'];

export default function StarsChart({ repos }) {
  const data = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6)
    .map((r) => ({ name: r.name.length > 14 ? r.name.slice(0, 14) + '…' : r.name, stars: r.stargazers_count }));

  if (data.every((d) => d.stars === 0)) return null;

  return (
    <div className="chart-card">
      <h3 className="chart-title">Top Repos por ⭐</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip
            contentStyle={{ background: '#1a1f2e', border: '1px solid #2d3548', borderRadius: 8, color: '#e2e8f0' }}
            cursor={{ fill: 'rgba(255,255,255,0.04)' }}
          />
          <Bar dataKey="stars" radius={[6, 6, 0, 0]}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
