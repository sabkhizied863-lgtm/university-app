import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { StudentContext } from "../Context/StudentContext";
import profileImg from "../assets/blank-profile-picture-973460_1280.png";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useContext(StudentContext);

  const etudiant = etudiants.find((item) => String(item.id) === String(id));

  if (!etudiant) {
    return (
      <section className="container">
        <div className="card">
          <h1>Étudiant introuvable !</h1>
          <Link to="/etudiants" className="btn" style={{ display: "inline-block", textDecoration: "none" }}>
            Retour à la liste
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container">
      <div className="card">
        <img
          src={etudiant.image || profileImg}
          className="profile_pic"
          alt="Profil"
        />
        <h1>Détails de l'étudiant</h1>
        <p className="label">
          Nom & Prénom :{" "}
          <span className="student-props">
            {etudiant.prenom} {etudiant.nom}
          </span>
        </p>
        <p className="label">
          Email : <span className="student-props">{etudiant.email}</span>
        </p>
        <p className="label">
          Téléphone : <span className="student-props">{etudiant.telephone}</span>
        </p>
        <p className="label">
          Filière : <span className="student-props">{etudiant.filiere}</span>
        </p>
        <p className="label">
          Année d'étude :{" "}
          <span className="student-props">{etudiant.anneeEtude}</span>
        </p>
        <p className="label">
          Groupe : <span className="student-props">{etudiant.groupe}</span>
        </p>
        <p className="label">
          Ville :{" "}
          <span className="student-props">{etudiant.ville || "Non renseignée"}</span>
        </p>
        <Link
          to="/etudiants"
          className="btn"
          style={{ display: "inline-block", textDecoration: "none" }}
        >
          Retour à la liste
        </Link>
      </div>
    </section>
  );
}

export default DetailEtudiant;
