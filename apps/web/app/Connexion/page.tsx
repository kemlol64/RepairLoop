"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormulaireConnexion } from "../../components/FormConnexion";

export default function ConnexionPage() {
  const router = useRouter();
  const [messageErreur, setMessageErreur] = useState("");

  async function handleConnexion(mail: string, motDePasse: string) {
    try {
      const reponse = await fetch("http://localhost:4000/connexion", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ mail, motDePasse })
      });

      const resultat = await reponse.json();

      if (reponse.ok) {
        router.push("/");
      } else {
        setMessageErreur(resultat.message);
      }
    } catch {
      setMessageErreur("Impossible de contacter le serveur.");
    }
  }

  return (
    <div>
      <h1>Connexion</h1>
      <FormulaireConnexion onConnecter={handleConnexion} />
      {messageErreur && <p>{messageErreur}</p>}
    </div>
  );
}