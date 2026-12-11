import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="container">
      <div className="card">
        <h1>Bienvenue à l'ISIMA</h1>
        <p className="student-props">
          Application de gestion des étudiants. Consultez la liste, ajoutez ou
          modifiez les fiches étudiants.
        </p>
        <Link
          to="/etudiants"
          className="add-button"
          style={{ display: "inline-block", textDecoration: "none" }}
        >
          Voir les étudiants
        </Link>
      </div>
    </section>
  );
}

export default Home;
