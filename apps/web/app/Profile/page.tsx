import type { Reparateur } from "../../../api/src/types/Reparateur";
import { Profil } from "../../components/Profile";

let reparteur01 : Reparateur = {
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
  return <Profil user={reparteur01} />;
}