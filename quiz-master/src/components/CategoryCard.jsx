import { FaJava, FaPython, FaHtml5, FaJs, FaReact, FaGlobe } from "react-icons/fa";

const icons = { java: FaJava, python: FaPython, html: FaHtml5, js: FaJs, react: FaReact, globe: FaGlobe };

export default function CategoryCard({ category, onStart }) {
  const Icon = icons[category.icon] || FaGlobe;
  return (
    <button className="category-card" onClick={() => onStart(category)}>
      <span className="category-icon">
        <Icon />
      </span>
      <h3>{category.name}</h3>
      <p>{category.description}</p>
      <span className="category-meta">{category.questions.length} questions</span>
    </button>
  );
}
