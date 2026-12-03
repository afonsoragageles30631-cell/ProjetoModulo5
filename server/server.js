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

app.listen(3001, () => {
  console.log("Servidor iniciado em http://localhost:3001");
});
