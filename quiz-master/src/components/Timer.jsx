import { FaClock } from "react-icons/fa";

export default function Timer({ timeLeft }) {
  return (
    <div className={`timer ${timeLeft <= 10 ? "danger" : ""}`}>
      <FaClock /> {timeLeft}s
    </div>
  );
}
