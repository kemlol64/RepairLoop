"use client";
import { FormulaireInscription } from "../../components/FormInscription";

export default function InscriptionPage() {
  function handleinscription(nom:string, prenom: string, role: string) {
    console.log(`Bienvenue ${nom} ${prenom} (${role})`);
  }
  return (
    <div>
      <h1>Inscription</h1>
      <FormulaireInscription
        onInscrire={handleinscription}
      />
      <p>Bienvenue sur notre site !</p>
    </div>
  );
}