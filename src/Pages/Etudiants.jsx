import { useState, useContext } from "react";
import { StudentContext } from "../Context/StudentContext";
import Student from "../Component/Student";
import StudentForm from "../Component/StudentForm";

function Etudiants() {
  const {
    etudiants,
    ajouterEtudiant,
    supprimerEtudiant,
    enregistrerModification,
  } = useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function handleModifierSubmit(id, donneesModifiees) {
    enregistrerModification(id, donneesModifiees);
    setEtudiantAModifier(null);
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section>
      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
        onAjouterEtudiant={ajouterEtudiant}
        etudiantAModifier={etudiantAModifier}
        onModifierEtudiant={handleModifierSubmit}
        onAnnuler={() => setEtudiantAModifier(null)}
      />

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Rechercher par filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #cbd3dc", minWidth: "240px" }}
        />
      </div>

      <div className="container">
        {etudiantsFiltres.map((etudiant) => (
          <Student
            key={etudiant.id}
            etudiant={etudiant}
            onSupprimer={supprimerEtudiant}
            onModifier={(item) => setEtudiantAModifier(item)}
          />
        ))}
      </div>
    </section>
  );
}

export default Etudiants;
