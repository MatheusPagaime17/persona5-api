const express = require("express");
const personas = require("./personaMap.json");

const app = express();
const PORT = process.env.PORT || 3000;

// rota principal
app.get("/", (req, res) => {
  res.json({
    message: "Persona API Online"
  });
});

// listar todas personas
app.get("/personas", (req, res) => {
  res.json(personas);
});

// buscar persona por nome
app.get("/personas/:name", (req, res) => {
  const persona = personas.find(
    p => p.name.toLowerCase() === req.params.name.toLowerCase()
  );

  if (!persona) {
    return res.status(404).json({
      error: "Persona não encontrada"
    });
  }

  res.json(persona);
});

// buscar por arcana
app.get("/arcana/:arcana", (req, res) => {
  const results = personas.filter(
    p => p.arcana.toLowerCase() === req.params.arcana.toLowerCase()
  );

  res.json(results);
});

app.listen(PORT, () => {
  console.log(`API rodando na porta ${PORT}`);
});