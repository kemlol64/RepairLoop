import { Demande } from "./Demande";
import { Reparateur } from "./Reparateur";

export interface Devis {
    id: number;
    demande: Demande;
    reparateur: Reparateur;
    travauxProposes: string;
    prixEstime: number;
    duree: string;
    echeanceValidite: Date;
    statut: "Actif" | "Retire" | "Accepte" | "Expire";
    dateCreation: Date;
}