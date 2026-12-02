export default function ProgressBar({ value, max }) {
  const percent = Math.round((value / max) * 100);
  return (
    <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100">
      <div className="progress-fill" style={{ width: `${percent}%` }} />
    </div>
  );
}
