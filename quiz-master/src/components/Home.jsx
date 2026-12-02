import { FaPlay, FaTrophy, FaCheckCircle, FaClock } from "react-icons/fa";
import CategoryCard from "./CategoryCard.jsx";
import { categories } from "../data/questions.js";

export default function Home({ history, onStart, onViewHistory }) {
  const completed = history.length;
  const highest = completed ? Math.max(...history.map((h) => h.percentage)) : 0;
  const recent = history.slice(0, 3);

  const scrollToCategories = () => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div>
      <section className="hero">
        <h1>Quiz Master</h1>
        <p>Welcome back! Pick a topic, beat the 30-second clock and see how much you really know.</p>
        <button className="btn btn-primary btn-lg" onClick={scrollToCategories}>
          <FaPlay /> Start Quiz
        </button>
      </section>

      <section className="stats">
        <div className="stat-card">
          <FaCheckCircle />
          <strong>{completed}</strong>
          <span>Quizzes completed</span>
        </div>
        <div className="stat-card">
          <FaTrophy />
          <strong>{highest}%</strong>
          <span>Highest score</span>
        </div>
      </section>

      <section id="categories">
        <h2>Choose a category</h2>
        <div className="category-grid">
          {categories.map((c) => (
            <CategoryCard key={c.id} category={c} onStart={onStart} />
          ))}
        </div>
      </section>

      <section className="card">
        <div className="card-head">
          <h2>
            <FaClock /> Recent activity
          </h2>
          {completed > 0 && (
            <button className="btn btn-ghost" onClick={onViewHistory}>
              View all
            </button>
          )}
        </div>
        {recent.length === 0 ? (
          <p className="muted">No quizzes yet. Choose a category above to take your first quiz.</p>
        ) : (
          <ul className="activity">
            {recent.map((h) => (
              <li key={h.id}>
                <span>{h.category}</span>
                <span className="muted">{new Date(h.date).toLocaleDateString()}</span>
                <span className={`badge ${h.passed ? "pass" : "fail"}`}>{h.percentage}%</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
