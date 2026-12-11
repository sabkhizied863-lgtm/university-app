import { useState } from "react";
import { Link } from "react-router-dom";
import profileImg from "../assets/blank-profile-picture-973460_1280.png";

function Student({ etudiant, onSupprimer, onModifier }) {
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  function basculerInformations() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  return (
    <div className="card">
      <img
        src={etudiant.image || profileImg}
        className="profile_pic"
        alt="Profil"
      />
      <h1>Fiche étudiant</h1>

      <p className="label">
        Nom & Prénom :{" "}
        <span className="student-props">
          {etudiant.prenom} {etudiant.nom}
        </span>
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
        Ville : <span className="student-props">{etudiant.ville || "Non renseignée"}</span>
      </p>

      {coordonneesVisibles && (
        <>
          <p className="label">
            Email : <span className="student-props">{etudiant.email}</span>
          </p>
          <p className="label">
            Téléphone : <span className="student-props">{etudiant.telephone}</span>
          </p>
        </>
      )}

      <div>
        <button className="btn" onClick={basculerInformations}>
          {coordonneesVisibles
            ? "Masquer les coordonnées"
            : "Afficher les coordonnées"}
        </button>
        <Link to={`/etudiants/${etudiant.id}`} className="btn" style={{ display: "inline-block", textDecoration: "none" }}>
          Détails
        </Link>
        <button className="btn" onClick={() => onModifier(etudiant)}>
          Modifier
        </button>
        <button className="btn" onClick={() => onSupprimer(etudiant.id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default Student;
