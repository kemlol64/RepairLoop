import express from "express";
import cors from "cors";

const app = express();
app.use(cors()); 
app.use(express.json());

app.get("/",(req, res) => { 
  console.log("Requête GET reçue sur /");
});
app.listen(4000, () => {
  console.log("API dans  http://localhost:4000");
});