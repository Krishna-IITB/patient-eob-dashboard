import express from "express";
import cors from "cors";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 4000;

const app = express();
app.use(cors());
app.use(express.json());

// Friendly root route so visitors to localhost:4000 see something useful
// instead of "Cannot GET /". Documents the available endpoints.
app.get("/", (_req, res) => {
  res.json({
    name: "Patient Benefits & EOB API",
    endpoints: [
      "GET /api/patients",
      "GET /api/patients/:id",
      "GET /api/patients/:id/eobs/:eobId",
    ],
  });
});



// Load mock data once at startup. In a real app this would be a DB call.
const dataPath = join(__dirname, "data.json");
const { patients } = JSON.parse(await readFile(dataPath, "utf-8"));

// GET /api/patients — list view (slim payload, no nested eobs/benefits)
app.get("/api/patients", (_req, res) => {
  const summary = patients.map(({ id, name, dob, payer, status }) => ({
    id,
    name,
    dob,
    payer,
    status,
  }));
  res.json(summary);
});

// GET /api/patients/:id — full patient record
app.get("/api/patients/:id", (req, res) => {
  const patient = patients.find((p) => String(p.id) === req.params.id);
  if (!patient) return res.status(404).json({ error: "Patient not found" });
  res.json(patient);
});

// GET /api/patients/:id/eobs/:eobId — single EOB with analysis
app.get("/api/patients/:id/eobs/:eobId", (req, res) => {
  const patient = patients.find((p) => String(p.id) === req.params.id);
  if (!patient) return res.status(404).json({ error: "Patient not found" });
  const eob = patient.eobs.find((e) => e.id === req.params.eobId);
  if (!eob) return res.status(404).json({ error: "EOB not found" });
  res.json({ patient: { id: patient.id, name: patient.name }, eob });
});

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});
