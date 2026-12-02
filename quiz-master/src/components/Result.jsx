import { FaRedo, FaHome, FaCheckCircle, FaTimesCircle, FaQuestionCircle, FaLightbulb } from "react-icons/fa";

const message = (p) => {
  if (p >= 90) return "Outstanding! You really know your stuff.";
  if (p >= 70) return "Great job! Just a little more practice for perfection.";
  if (p >= 50) return "Good effort! You passed, keep practicing to improve.";
  return "Don't give up! Review the explanations below and try again.";
};

export default function Result({ result, onRestart, onHome }) {
  if (!result) return null;
  const { total, correct, incorrect, unanswered, percentage, passed, category, review } = result;

  // Circular progress indicator
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div>
      <div className="card result-card">
        <h2>{category} – Results</h2>

        <div className="ring">
          <svg viewBox="0 0 180 180" width="180" height="180">
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>
            <circle cx="90" cy="90" r={radius} className="ring-bg" />
            <circle
              cx="90"
              cy="90"
              r={radius}
              className="ring-fg"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 90 90)"
            />
          </svg>
          <div className="ring-label">{percentage}%</div>
        </div>

        <span className={`status ${passed ? "pass" : "fail"}`}>{passed ? "Passed" : "Failed"}</span>
        <p className="perf">{message(percentage)}</p>

        <div className="result-stats">
          <div><strong>{total}</strong><span>Total</span></div>
          <div className="ok"><strong>{correct}</strong><span>Correct</span></div>
          <div className="bad"><strong>{incorrect}</strong><span>Incorrect</span></div>
          <div className="skip"><strong>{unanswered}</strong><span>Unanswered</span></div>
        </div>

        <div className="result-actions">
          <button className="btn btn-primary" onClick={onRestart}>
            <FaRedo /> Restart Quiz
          </button>
          <button className="btn btn-ghost" onClick={onHome}>
            <FaHome /> Back to Home
          </button>
        </div>
      </div>

      <section className="card">
        <h2>Answer review</h2>
        {review.map((r, i) => (
          <div className="review-item" key={i}>
            <h4>
              {i + 1}. {r.question}
            </h4>
            <p>
              {r.picked === undefined ? (
                <span className="skip"><FaQuestionCircle /> Not answered</span>
              ) : r.picked === r.answer ? (
                <span className="ok"><FaCheckCircle /> {r.options[r.picked]}</span>
              ) : (
                <span className="bad"><FaTimesCircle /> {r.options[r.picked]}</span>
              )}
            </p>
            {r.picked !== r.answer && (
              <p className="ok"><FaCheckCircle /> Correct answer: {r.options[r.answer]}</p>
            )}
            <p className="explanation"><FaLightbulb /> {r.explanation}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
