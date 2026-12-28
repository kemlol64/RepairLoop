import express from "express";
import cors from "cors";
import { readFile, writeFile } from "node:fs/promises";

const app = express();
app.use(cors()); 
app.use(express.json());

type UtilisateurDansData = {
  id: number;
  nom: string;
  prenom: string;
  mail: string;
  motDePasse: string;
  role: "utilisateur" | "reparateur";
};

const fichierUtilisateurs = new URL("../data/utilisateurs.json", import.meta.url);

async function lireUtilisateurs() {
  const contenu = await readFile(fichierUtilisateurs, "utf8");
  return JSON.parse(contenu) as UtilisateurDansData[];
}

async function ecrireUtilisateurs(utilisateurs: UtilisateurDansData[]) {
  await writeFile(fichierUtilisateurs, JSON.stringify(utilisateurs));
}

app.get("/",(req, res) => { 
  console.log("Requête GET reçue sur /");
});

app.post("/inscription", async (req, res) => {
  const { nom, prenom, mail, motDePasse, role } = req.body;

  if (!nom || !prenom || !mail || !motDePasse || !role) {
    return res.status(400).json({ message: "Tous les champs sont requis." });
  }

  const utilisateurs = await lireUtilisateurs();
  const utilisateurExiste = utilisateurs.some((utilisateur) =>utilisateur.mail === mail);

  if (utilisateurExiste) {
    return res.status(409).json({
      message: "Cet utilisateur existe déjà."
    });
  }

  const nouvelUtilisateur: UtilisateurDansData = {id: Date.now(), nom, prenom, mail, motDePasse, role};

  utilisateurs.push(nouvelUtilisateur);
  await ecrireUtilisateurs(utilisateurs);

  return res.status(201).json({
    message: "Compte créé."
  });
});







app.post("/connexion", async (req, res) => {
  const { mail, motDePasse } = req.body;

  if (!mail || !motDePasse) {
    return res.status(400).json({ message: "Tous les champs sont requis." });
  }
  const utilisateurs = await lireUtilisateurs();
  const utilisateurTrouve = utilisateurs.find(
    (utilisateur) => utilisateur.mail === mail && utilisateur.motDePasse === motDePasse
  );

  if (!utilisateurTrouve) {
    return res.status(401).json({
      message: "Accès invalide. Veuillez réessayer."
    });
  }

  return res.json({
    message: "Connexion réussie."
  });
});








app.listen(4000, () => {
  console.log("API dans  http://localhost:4000");
});