 "use client";

import type { SubmitEvent } from "react";
import type { Reparateur } from "../../api/src/types/Reparateur";
import type { Utilisateur } from "../../api/src/types/Utilisateur";

export type DonneesProfil = {
  image: string;
  nom: string;
  prenom: string;
  mail: string;
  description?: string;
  categorie?: string;
  zone?: string;
  disponibilites?: string;
  nbReparationTermine?: number;
};

type Props = {
  profil: Utilisateur | Reparateur;
  onEnregistrer: (donnees: DonneesProfil) => void | Promise<void>;
};

export function FormulaireProfil({ profil, onEnregistrer }: Props) {
  function envoyer(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const champs = new FormData(e.currentTarget);
    const donnees: DonneesProfil = {
      image: String(champs.get("image")),
      nom: String(champs.get("nom")),
      prenom: String(champs.get("prenom")),
      mail: String(champs.get("mail")),
    };

    if (profil.role === "reparateur") {
      donnees.description = String(champs.get("description"));
      donnees.categorie = String(champs.get("categorie"));
      donnees.zone = String(champs.get("zone"));
      donnees.disponibilites = String(champs.get("disponibilites"));
      donnees.nbReparationTermine = Number(champs.get("nbReparationTermine"));
    }

    void onEnregistrer(donnees);
  }

  return (
    <form onSubmit={envoyer}>
      <input name="image" defaultValue={profil.image} />
      <input name="nom" defaultValue={profil.nom} required />
      <input name="prenom" defaultValue={profil.prenom} required />
      <input name="mail" type="email" defaultValue={profil.mail} required />

      {profil.role === "reparateur" && (
        <>
          <textarea
            name="description"
            defaultValue={profil.description}
            required
          />
          <input
            name="categorie"
            defaultValue={profil.categorie}
            required
          />
          <input name="zone" defaultValue={profil.zone} required />
          <input
            name="disponibilites"
            defaultValue={profil.disponibilites}
            required
          />
          <input
            name="nbReparationTermine"
            type="number"
            min="0"
            defaultValue={profil.nbReparationTermine}
            required
          />
        </>
      )}

      <button type="submit">Enregistrer</button>
    </form>
  );
}