import express from "express";
import cors from "cors";
import morgan from "morgan";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, "data", "portfolios.json");

app.use(cors());
app.use(express.json({ limit: "4mb" }));
app.use(morgan("dev"));

function readDB() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch {
    return { portfolios: [] };
  }
}
function writeDB(db) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
}

app.get("/api/health", (_, res) => res.json({ ok: true }));

// List with optional filters: skill, role, q
app.get("/api/portfolios", (req, res) => {
  const { skill, role, q } = req.query;
  let items = readDB().portfolios;
  if (skill) items = items.filter(p => (p.skills||[]).map(s=>s.toLowerCase()).includes(String(skill).toLowerCase()));
  if (role) items = items.filter(p => String(p.hero?.title||"").toLowerCase().includes(String(role).toLowerCase()));
  if (q) {
    const needle = String(q).toLowerCase();
    items = items.filter(p => (p.hero?.name||"").toLowerCase().includes(needle) 
      || (p.hero?.title||"").toLowerCase().includes(needle) 
      || (p.about?.bio||"").toLowerCase().includes(needle));
  }
  res.json({ data: items });
});

app.get("/api/portfolios/:id", (req, res) => {
  const db = readDB();
  const item = db.portfolios.find(p => p.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json({ data: item });
});

app.post("/api/portfolios", (req, res) => {
  const db = readDB();
  const id = uuidv4();
  const now = new Date().toISOString();
  const item = { id, createdAt: now, updatedAt: now, ...req.body };
  db.portfolios.unshift(item);
  writeDB(db);
  res.status(201).json({ data: item });
});

app.put("/api/portfolios/:id", (req, res) => {
  const db = readDB();
  const i = db.portfolios.findIndex(p => p.id === req.params.id);
  if (i === -1) return res.status(404).json({ error: "Not found" });
  const now = new Date().toISOString();
  db.portfolios[i] = { ...db.portfolios[i], ...req.body, updatedAt: now };
  writeDB(db);
  res.json({ data: db.portfolios[i] });
});

app.listen(PORT, () => console.log("API on http://localhost:"+PORT));
