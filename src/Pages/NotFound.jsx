import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="container">
      <div className="card">
        <h1>404</h1>
        <p className="student-props">Page introuvable</p>
        <Link
          to="/"
          className="btn"
          style={{ display: "inline-block", textDecoration: "none" }}
        >
          Retour à l'accueil
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
