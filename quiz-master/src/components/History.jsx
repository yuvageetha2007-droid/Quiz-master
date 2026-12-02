import { FaTrash, FaHome, FaHistory } from "react-icons/fa";

export default function History({ history, onClear, onHome }) {
  return (
    <div className="card">
      <div className="card-head">
        <h2>
          <FaHistory /> Quiz history
        </h2>
        <div className="row">
          <button className="btn btn-ghost" onClick={onHome}>
            <FaHome /> Home
          </button>
          <button className="btn btn-danger" disabled={history.length === 0} onClick={onClear}>
            <FaTrash /> Clear History
          </button>
        </div>
      </div>

      {history.length === 0 ? (
        <p className="muted">Nothing here yet. Finish a quiz and it will show up in this list.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Score</th>
                <th>Percentage</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.id}>
                  <td>{h.category}</td>
                  <td>
                    {h.correct}/{h.total}
                  </td>
                  <td>
                    <span className={`badge ${h.passed ? "pass" : "fail"}`}>{h.percentage}%</span>
                  </td>
                  <td>{new Date(h.date).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
