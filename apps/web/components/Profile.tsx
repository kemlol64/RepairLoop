"use client";

import type { Reparateur } from "../../api/src/types/Reparateur";
import type { Utilisateur } from "../../api/src/types/Utilisateur";
import { useRouter } from "next/navigation";

interface Props {
  user: Utilisateur | Reparateur;
  onModifier: () => void;
}

export function Profil({ user, onModifier }: Props) {
  const router = useRouter();

  return (
    <div style={{ maxWidth: 600, margin: "0 auto",padding: 20 }}>
      <div style={{ display: "flex", gap:20, alignItems: "center" }}>
        <img
          src={user.image}
          alt="Photo de profil"
          style={{ width: 120, height: 120,borderRadius: "50%",objectFit: "cover" }}
        />
        <div>
          <h1>{user.nom}</h1>
          <p>{user.mail}</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
        <button type="button" onClick={onModifier}>
          Modifier le profil
        </button>
        <button type="button" onClick={() => router.push("/")}>
          Déconnexion
        </button>
      </div>

      {user.role === "reparateur" && (
        <div>
          <h2>Présentation</h2>
          <p>{user.description}</p>
          <p>Catégorie : {user.categorie}</p>
          <p>Zone desservie : {user.zone}</p>
          <p>Disponibilités : {user.disponibilites}</p>
          <p>Réparations terminées : {user.nbReparationTermine}</p>
        </div>
      )}
    </div>
  );
}