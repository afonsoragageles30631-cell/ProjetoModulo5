const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

let livros = JSON.parse(fs.readFileSync("./livros.json", "utf8"));

function save() {
  fs.writeFileSync("./livros.json", JSON.stringify(livros, null, 2));
}

app.get("/api/livros", (req, res) => {
  res.json(livros);
});

app.post("/api/livros", (req, res) => {
  const { name, genre, pages } = req.body;
  if (!name || !genre || pages < 0 || pages === "") {
    return res.status(400).json({ error: "Dados inválidos." });
  }

  const novo = { id: Date.now(), name, genre, pages: Number(pages) };
  livros.push(novo);
  save();
  res.status(201).json(novo);
});

app.delete("/api/livros/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = livros.findIndex((l) => l.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Livro não encontrado." });
  }

  livros.splice(index, 1);
  save();
  res.status(204).end();
});

app.listen(3001, () => {
  console.log("Servidor iniciado em http://localhost:3001");
});
