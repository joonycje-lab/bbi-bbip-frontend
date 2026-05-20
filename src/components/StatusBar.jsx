function StatusBar({
  icon,
  label,
  value,
  type,
}) {
  return (
    <div className="status-row">
      <div className="status-label">
        <span>
          {icon} {label}
        </span>

        <strong>{value}</strong>
      </div>

      <div className="bar">
        <div
          className={`bar-fill ${type}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default StatusBar;