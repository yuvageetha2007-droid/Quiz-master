import { FaCheckCircle, FaTimesCircle, FaLightbulb } from "react-icons/fa";

export default function Question({ question, selected, locked, onSelect }) {
  const letters = ["A", "B", "C", "D"];

  const optionClass = (i) => {
    let cls = "option";
    if (!locked && selected === i) cls += " selected";
    if (locked && i === question.answer) cls += " correct";
    if (locked && selected === i && i !== question.answer) cls += " wrong";
    return cls;
  };

  return (
    <div className="question">
      <h2>{question.question}</h2>
      <div className="options">
        {question.options.map((opt, i) => (
          <button key={opt} className={optionClass(i)} disabled={locked} onClick={() => onSelect(i)}>
            <span className="letter">{letters[i]}</span>
            <span className="opt-text">{opt}</span>
            {locked && i === question.answer && <FaCheckCircle />}
            {locked && selected === i && i !== question.answer && <FaTimesCircle />}
          </button>
        ))}
      </div>
      {locked && (
        <div className="explanation">
          <FaLightbulb /> {selected === undefined ? "Time ran out. " : ""}
          {question.explanation}
        </div>
      )}
    </div>
  );
}
