"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormulaireInscription } from "../../components/FormInscription";

export default function InscriptionPage() {
  const router = useRouter();
  const [messageErreur, setMessageErreur] = useState("");

  async function handleInscription(
    nom: string,
    prenom: string,
    mail: string,
    motDePasse: string,
    role: string
  ) {
    try {
      const reponse = await fetch("http://localhost:4000/inscription", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ nom, prenom, mail, motDePasse, role })
      });

      const resultat = await reponse.json();

      if (reponse.ok) {
        router.push("/");
      } else if (reponse.status === 409) {
        router.push("/Connexion");
      } else {
        setMessageErreur(resultat.message);
      }
    } catch {
      setMessageErreur("Impossible de contacter le serveur.");
    }
  }

  return (
    <div>
      <h1>Inscription</h1>
      <FormulaireInscription
        onInscrire={handleInscription}
      />
      <p>Bienvenue sur notre site !</p>
      {messageErreur && <p>{messageErreur}</p>}
    </div>
  );
}