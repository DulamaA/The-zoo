import { Link } from "react-router-dom";

export default function ErrorElement() {
  return (
    <div className="card" role="alert" aria-live="polite">
      Något gick fel. <Link to="/">Tillbaka</Link>
    </div>
  );
}
