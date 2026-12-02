import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight, FaCheck, FaPaperPlane } from "react-icons/fa";
import Question from "./Question.jsx";
import Timer from "./Timer.jsx";
import ProgressBar from "./ProgressBar.jsx";
import { playSound } from "../sound.js";

const TIME_PER_QUESTION = 30;
const PASS_PERCENT = 50;

const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// Shuffle the questions AND the options of each question
const prepare = (questions) =>
  shuffle(questions).map((q) => {
    const correctText = q.options[q.answer];
    const options = shuffle(q.options);
    return { ...q, options, answer: options.indexOf(correctText) };
  });

export default function Quiz({ category, sound, onFinish }) {
  const [questions] = useState(() => prepare(category.questions));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState({}); // { questionIndex: optionIndex }
  const [locked, setLocked] = useState({}); // { questionIndex: true }
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);

  const total = questions.length;
  const isLocked = !!locked[current];
  const play = (type) => sound && playSound(type);

  // Warn the user if they try to close or refresh the tab during a quiz
  useEffect(() => {
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  // Countdown timer (runs only while the current question is unlocked)
  useEffect(() => {
    if (isLocked) return;
    if (timeLeft <= 0) {
      handleTimeUp();
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft, isLocked, current]);

  const goTo = (index) => {
    setCurrent(index);
    setTimeLeft(TIME_PER_QUESTION);
  };

  const handleSelect = (optionIndex) => {
    if (isLocked) return;
    play("click");
    setSelected({ ...selected, [current]: optionIndex });
  };

  const submitAnswer = () => {
    if (selected[current] === undefined) return;
    setLocked({ ...locked, [current]: true });
    play(selected[current] === questions[current].answer ? "correct" : "wrong");
  };

  const handleTimeUp = () => {
    const newLocked = { ...locked, [current]: true };
    setLocked(newLocked);
    if (current < total - 1) goTo(current + 1);
    else finish();
  };

  const finish = () => {
    let correct = 0;
    let incorrect = 0;
    const review = questions.map((q, i) => {
      const picked = selected[i];
      if (picked !== undefined) picked === q.answer ? correct++ : incorrect++;
      return { question: q.question, options: q.options, answer: q.answer, picked, explanation: q.explanation };
    });
    const unanswered = total - correct - incorrect;
    const percentage = Math.round((correct / total) * 100);
    play("finish");
    onFinish({
      category: category.name,
      total,
      correct,
      incorrect,
      unanswered,
      percentage,
      passed: percentage >= PASS_PERCENT,
      date: new Date().toISOString(),
      review,
    });
  };

  const submitQuiz = () => {
    const unanswered = total - Object.keys(selected).length;
    const message = unanswered > 0 ? `You have ${unanswered} unanswered question(s). Submit anyway?` : "Submit your quiz now?";
    if (window.confirm(message)) finish();
  };

  return (
    <div className="quiz card">
      <div className="quiz-top">
        <div>
          <span className="muted">{category.name}</span>
          <h3>
            Question {current + 1}/{total}
          </h3>
        </div>
        <Timer timeLeft={isLocked ? 0 : timeLeft} />
      </div>

      <ProgressBar value={current + 1} max={total} />

      <Question question={questions[current]} selected={selected[current]} locked={isLocked} onSelect={handleSelect} />

      <div className="quiz-actions">
        <button className="btn btn-ghost" disabled={current === 0} onClick={() => goTo(current - 1)}>
          <FaArrowLeft /> Previous
        </button>

        {!isLocked && (
          <button className="btn btn-primary" disabled={selected[current] === undefined} onClick={submitAnswer}>
            <FaCheck /> Submit Answer
          </button>
        )}

        {current < total - 1 ? (
          <button className="btn btn-ghost" onClick={() => goTo(current + 1)}>
            Next <FaArrowRight />
          </button>
        ) : (
          <button className="btn btn-success" onClick={submitQuiz}>
            <FaPaperPlane /> Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
}
