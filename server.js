const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const db = new DatabaseSync(path.join(__dirname, "data", "tournee.db"));

db.exec(`
    CREATE TABLE IF NOT EXISTS demandes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        id_enfant INTEGER NOT NULL,
        nom TEXT NOT NULL,
        email TEXT NOT NULL,
        cadeaux TEXT NOT NULL,
        cree_le TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
`);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/api/demandes", (req, res) => {
    const idEnfant = Number(req.body.idEnfant);
    const nom = String(req.body.nom || "").trim();
    const email = String(req.body.email || "").trim();
    const cadeaux = req.body.cadeaux;

    if (!idEnfant || !nom || !email || !Array.isArray(cadeaux) || cadeaux.length === 0) {
        return res.status(400).json({ erreur: "Demande incomplète" });
    }

    const insertion = db.prepare(`
        INSERT INTO demandes (id_enfant, nom, email, cadeaux)
        VALUES (?, ?, ?, ?)
    `);

    const resultat = insertion.run(idEnfant, nom, email, JSON.stringify(cadeaux));

    res.status(201).json({
        id: Number(resultat.lastInsertRowid),
        message: "Demande enregistrée",
    });
});

app.listen(port, () => {
    console.log("API : http://localhost:" + port);
});