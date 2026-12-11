import { useState } from "react";
import "./StudentForm.css";

function StudentForm({ onAjouterEtudiant, etudiantAModifier, onModifierEtudiant, onAnnuler }) {
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [email, setEmail] = useState(etudiantAModifier?.email || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
  const [anne, setAnne] = useState(etudiantAModifier?.anneeEtude || "");
  const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");
  const [image, setImage] = useState(etudiantAModifier?.image || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const donneesEtudiant = {
      nom,
      prenom,
      email,
      telephone,
      filiere,
      anneeEtude: anne,
      groupe,
      ville,
      image,
    };

    if (etudiantAModifier) {
      onModifierEtudiant(etudiantAModifier.id, donneesEtudiant);
    } else {
      onAjouterEtudiant(donneesEtudiant);
      setNom("");
      setPrenom("");
      setEmail("");
      setTelephone("");
      setFiliere("");
      setAnne("");
      setGroupe("");
      setVille("");
      setImage("");
      e.target.reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="studentForm">
      <label htmlFor="nom">Nom : </label>
      <input
        type="text"
        id="nom"
        name="nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        required
      />

      <label htmlFor="prenom">Prenom : </label>
      <input
        type="text"
        id="prenom"
        name="prenom"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
        required
      />

      <label htmlFor="email">Email : </label>
      <input
        type="email"
        id="email"
        name="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label htmlFor="telephone">Téléphone : </label>
      <input
        type="tel"
        id="telephone"
        name="telephone"
        value={telephone}
        onChange={(e) => setTelephone(e.target.value)}
        required
      />

      <label htmlFor="filiere">Filière : </label>
      <select
        name="filiere"
        id="filiere"
        value={filiere}
        onChange={(e) => setFiliere(e.target.value)}
        required
      >
        <option value="">Choisir une filiére</option>
        <option value="GLSI">GLSI</option>
        <option value="LBC">LBC</option>
        <option value="IRS">IRS</option>
      </select>

      <label htmlFor="anne">Année : </label>
      <select
        name="anne"
        id="anne"
        value={anne}
        onChange={(e) => setAnne(e.target.value)}
        required
      >
        <option value="">Choisir une année d'etude</option>
        <option value="1">1er année</option>
        <option value="2">2éme année</option>
        <option value="3">3éme année</option>
      </select>

      <label htmlFor="groupe">Groupe : </label>
      <select
        name="groupe"
        id="groupe"
        value={groupe}
        onChange={(e) => setGroupe(e.target.value)}
        required
      >
        <option value="">Choisir un Groupe</option>
        <option value="GLSI A">GLSI A</option>
        <option value="GLSI B">GLSI B</option>
        <option value="GLSI C">GLSI C</option>
      </select>

      <label htmlFor="ville">Ville : </label>
      <input
        type="text"
        id="ville"
        name="ville"
        value={ville}
        onChange={(e) => setVille(e.target.value)}
        required
      />

      <label htmlFor="image">Image : </label>
      <input
        type="file"
        id="image"
        accept="image/*"
        onChange={(e) => {
          const fichier = e.target.files[0];
          if (fichier) {
            setImage(URL.createObjectURL(fichier));
          }
        }}
      />

      <div className="form-actions" style={{ gridColumn: "2", display: "flex", gap: "10px" }}>
        <button type="submit" className="btn-submit">
          {etudiantAModifier ? "Enregistrer" : "Ajouter"}
        </button>
        {etudiantAModifier && (
          <button
            type="button"
            className="btn"
            onClick={onAnnuler}
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
