import { Link } from "react-router-dom";

export default function AnimalsPage() {
  return (
    <section className="card">
      <h1>Våra djur</h1>
      <p>Här kan du lära dig mer om djuren på vår zoo.</p>

      <Link className="button" to="/animals/1">
        Öppna exempel-djur (id: 1)
      </Link>
    </section>
  );
}
