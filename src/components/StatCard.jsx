export default function StatCard({ icon, label, value, delay = 0 }) {
  return (
    <div className="stat-card" style={{ animationDelay: `${delay}ms` }}>
      <span className="stat-icon">{icon}</span>
      <span className="stat-value">{value?.toLocaleString()}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
