import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import Quiz from "./components/Quiz.jsx";
import Result from "./components/Result.jsx";
import History from "./components/History.jsx";

// Read a value from localStorage safely
const load = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [page, setPage] = useState("home"); // home | quiz | result | history
  const [category, setCategory] = useState(null);
  const [quizKey, setQuizKey] = useState(0); // changing this restarts the quiz
  const [result, setResult] = useState(null);
  const [theme, setTheme] = useState(() => load("qm-theme", "light"));
  const [sound, setSound] = useState(() => load("qm-sound", true));
  const [history, setHistory] = useState(() => load("qm-history", []));

  // Keep localStorage in sync with state
  useEffect(() => {
    localStorage.setItem("qm-theme", JSON.stringify(theme));
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  useEffect(() => localStorage.setItem("qm-sound", JSON.stringify(sound)), [sound]);
  useEffect(() => localStorage.setItem("qm-history", JSON.stringify(history)), [history]);

  const navigate = (target) => {
    if (page === "quiz" && !window.confirm("Leave the quiz? Your progress will be lost.")) return;
    setPage(target);
  };

  const startQuiz = (cat) => {
    setCategory(cat);
    setQuizKey((k) => k + 1);
    setResult(null);
    setPage("quiz");
  };

  const finishQuiz = (res) => {
    setResult(res);
    const { review, ...summary } = res; // history only needs the summary
    setHistory((h) => [{ ...summary, id: Date.now() }, ...h].slice(0, 50));
    setPage("result");
  };

  const clearHistory = () => {
    if (window.confirm("Clear all quiz history?")) setHistory([]);
  };

  return (
    <div className="app">
      <Navbar
        page={page}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme(theme === "light" ? "dark" : "light")}
        sound={sound}
        onToggleSound={() => setSound(!sound)}
      />
      <main className="page" key={page === "quiz" ? `quiz-${quizKey}` : page}>
        {page === "home" && <Home history={history} onStart={startQuiz} onViewHistory={() => setPage("history")} />}
        {page === "quiz" && <Quiz key={quizKey} category={category} sound={sound} onFinish={finishQuiz} />}
        {page === "result" && (
          <Result
            result={result}
            onRestart={() => startQuiz(category)}
            onHome={() => setPage("home")}
          />
        )}
        {page === "history" && <History history={history} onClear={clearHistory} onHome={() => setPage("home")} />}
      </main>
    </div>
  );
}
