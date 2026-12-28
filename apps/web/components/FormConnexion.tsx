"use client";
import type { SubmitEvent } from "react";

type Props = {
  onConnecter: (mail: string, motDePasse: string) => void;
};

export function FormulaireConnexion({ onConnecter }: Props) {
  function envoyer(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const attributs=new FormData(e.currentTarget);
    onConnecter(
      String(attributs.get("mail")),
      String(attributs.get("motDePasse"))
    );
  }

  return (
    <form onSubmit={envoyer}>
      <input name="mail" type="email" placeholder="Email" required />
      <input name="motDePasse" type="password" placeholder="Mot de passe" required />
      <button type="submit">Se connecter</button>
    </form>
  );
}