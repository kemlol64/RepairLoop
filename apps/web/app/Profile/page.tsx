"use client";

import { useState } from "react";
import type { Reparateur } from "../../../api/src/types/Reparateur";
import type { Utilisateur } from "../../../api/src/types/Utilisateur";
import {
  FormulaireProfil,
  type DonneesProfil,
} from "../../components/FormProfile";
import { Profil } from "../../components/Profile";

const reparteur01: Reparateur = {
  id: 1,
  isActive: true,
  nom: "Messi",
  prenom: "Lionel",
  mail: "Messi@vdn.fr",
  image: "/photo.jpg",
  role: "reparateur",
  description: "Je répare les lave-linge.",
  categorie: "Électroménager",
  zone: "Pau",
  disponibilites: "Le samedi",
  nbReparationTermine: 3,
};

export default function ProfilPage() {
  const [profil, setProfil] = useState<Utilisateur | Reparateur>(reparteur01);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [messageErreur, setMessageErreur] = useState("");

  async function enregistrerProfil(donnees: DonneesProfil) {
    setMessageErreur("");
    try {
    const ProfilRole =
        profil.role === "reparateur" ?"reparateurs" : "utilisateurs";
      const reponse = await fetch(
        `http://localhost:4000/${ProfilRole}/${profil.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(donnees),
        }
      );

      const resultat = await reponse.json();

      if (!reponse.ok) {
        setMessageErreur("Impossible de mettre à jour le profil.");
        return;
      }

      setProfil((profilActuel) => ({...profilActuel,...donnees, }));
      setAfficherFormulaire(false);
    } catch {
      setMessageErreur("Impossible de contacter le serveur.");
    }
  }

  return (
    <>
      <Profil
        user={profil}
        onModifier={() => setAfficherFormulaire(true)}
      />

      {afficherFormulaire && (
        <FormulaireProfil
          profil={profil}
          onEnregistrer={enregistrerProfil}
        />
      )}

      {messageErreur && <p>{messageErreur}</p>}
    </>
  );
}