import { User } from "./User";

export interface Reparateur extends User {
    role: "reparateur";
    description:string;
    categorie:string;
    zone: string;
    disponibilites:string;
    nbReparationTermine:number;
}