"use client";
import type { SubmitEvent } from "react";

type Props = {
  onInscrire: (nom: string, prenom: string, role: string) =>void;
};

export function FormulaireInscription({ onInscrire }: Props) {
  function envoyer(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const champs=new FormData(e.currentTarget);
    onInscrire(String(champs.get("nom")), String(champs.get("prenom")), String(champs.get("role")));
  }

  return (
    <form onSubmit={envoyer}>
      <input name="nom" placeholder="Nom" required />
      <input name="prenom" placeholder="Prénom" required />
      <input name="mail" type="email" placeholder="Email" required />
      <input name="motDePasse" type="password" placeholder="Mot de passe" required />
      <select name="role">
        <option value="utilisateur">Propriétaire</option>
        <option value="reparateur">Réparateur</option>
      </select>
      <button type="submit">Créer mon compte</button>
    </form>
  );
}