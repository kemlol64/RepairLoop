
import type {SubmitEvent } from "react";

type Props = {
  image: string;
  nom: string;
  prenom: string;
  mail: string;
  onEnregistrer: (image: string, nom: string, prenom: string, mail: string) => void;
};

export function FormulaireProfil({ image,nom, prenom, mail, onEnregistrer }: Props) {
  function envoyer(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const champs =new FormData(e.currentTarget);
    onEnregistrer(String(champs.get("image")), String(champs.get("nom")), String(champs.get("prenom")), String(champs.get("mail")));
  }

  return (
    <form onSubmit={envoyer}>
      <input name="image" defaultValue={image} />
      <input name="nom" defaultValue={nom} required />
      <input name="prenom" defaultValue={prenom} required />
      <input name="mail" type="email" defaultValue={mail} required />
      <button type="submit">Enregistrer</button>
    </form>
  );
}