export default function TodoStats({ todos = [] }) {
  const total = todos.length;
  const selesai = todos.filter((t) => t.selesai).length;
  const belumSelesai = total - selesai;
  const persentase = total > 0 ? Math.round((selesai / total) * 100) : 0;

  return (
    <div className="todo-stats">
      <div className="stats-cards">
        <div className="stat-card stat-total">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <span className="stat-label">Total Tugas</span>
            <span className="stat-value">{total}</span>
          </div>
        </div>

        <div className="stat-card stat-pending">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <span className="stat-label">Belum Selesai</span>
            <span className="stat-value">{belumSelesai}</span>
          </div>
        </div>

        <div className="stat-card stat-completed">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <span className="stat-label">Selesai</span>
            <span className="stat-value">{selesai}</span>
          </div>
        </div>
      </div>

      {total > 0 && (
        <div className="progress-container">
          <div className="progress-info">
            <span className="progress-label">Progres Penyelesaian</span>
            <span className="progress-text">{persentase}%</span>
          </div>
          <div className="progress-bar-bg">
            <div
              className="progress-bar-fill"
              style={{ width: `${persentase}%` }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
}
