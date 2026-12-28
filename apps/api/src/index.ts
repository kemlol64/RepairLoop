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
  image?: string;
  description?: string;
  categorie?: string;
  zone?: string;
  disponibilites?: string;
  nbReparationTermine?: number;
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



async function modifierProfil(req: express.Request,res: express.Response,role: "utilisateur" | "reparateur") {
  const id = Number(req.params.id);
  const { nom, prenom, mail, image, description, categorie, zone, disponibilites, nbReparationTermine } = req.body;

  if (
    typeof nom !== "string" ||typeof prenom!== "string" ||typeof mail!== "string" ||
    !nom ||!prenom ||!mail
  ) {
    return res.status(400).json({ message: "Nom, prénom et adresse e-mail sont requis." });
  }

  const utilisateurs = await lireUtilisateurs();
  const index = utilisateurs.findIndex(
    (u) => u.id === id && u.role === role
  );

  if (index === -1) {
    return res.status(401).json({ message: "Profile introuvable." });
  }

  const profil = utilisateurs[index];
  const mailExiste = utilisateurs.some(
    (utilisateur) => utilisateur.id !== id && utilisateur.mail === mail
  );

  if (mailExiste) {
    return res.status(409).json({ message: "Cette adresse e-mail est déjà utilisée." });
  }




  const profilModifie: UtilisateurDansData = {
    ...profil,nom: nom, prenom: prenom, mail: mail , ...{ image }
  };

  if (role === "reparateur") {
    profilModifie.description = typeof description === "string" ? description : profil.description;
    profilModifie.categorie =typeof categorie === "string" ? categorie : profil.categorie;
    profilModifie.zone =typeof zone === "string" ?zone : profil.zone;
    profilModifie.disponibilites =typeof disponibilites === "string" ? disponibilites :profil.disponibilites;
    profilModifie.nbReparationTermine =
    typeof nbReparationTermine === "number" ? nbReparationTermine : profil.nbReparationTermine;
  }

  utilisateurs[index] = profilModifie;
  await ecrireUtilisateurs(utilisateurs);

  const { motDePasse, ...profilPublic } = profilModifie; // Comme ca ont envoie justeke profil sans mot de passe

  return res.json({
    message: "Profil mis à jour.",
    profil: profilPublic,
  });
}

app.put("/utilisateurs/:id", (req, res) =>
  modifierProfil(req, res, "utilisateur")
);

app.put("/reparateurs/:id", (req, res) =>
  modifierProfil(req, res, "reparateur")
);








app.listen(4000, () => {
  console.log("API dans  http://localhost:4000");
});