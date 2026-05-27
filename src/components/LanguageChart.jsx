import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#6EE7B7', '#60A5FA', '#F472B6', '#FBBF24', '#A78BFA', '#34D399'];

export default function LanguageChart({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="chart-card">
      <h3 className="chart-title">Linguagens</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#1a1f2e', border: '1px solid #2d3548', borderRadius: 8, color: '#e2e8f0' }}
            formatter={(value, name) => [`${value} repos`, name]}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => <span style={{ color: '#94a3b8', fontSize: 13 }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
