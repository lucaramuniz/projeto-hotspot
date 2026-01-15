const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 3000;
const CSV_FILE = path.join(__dirname, "dados_visitantes.csv");

app.use(cors({ origin: "http://localhost:80" }));
app.use(express.json());

app.post("/salvar", (req, res) => {
  const { nome, cpf, mac } = req.body;
  const dataHora = new Date().toISOString();

  if (!fs.existsSync(CSV_FILE)) {
    fs.writeFileSync(CSV_FILE, "Data/Hora,Nome,CPF,MAC Address\n");
  }

  const linha = `${dataHora},${nome},${cpf},${mac}\n`;

  fs.appendFile(CSV_FILE, linha, (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Erro ao salvar os dados no servidor.");
    }
    console.log(`Dados salvos: ${linha.trim()}`);
    res.status(200).send("Dados salvos com sucesso.");
  });
});

app.listen(PORT, () => {
  console.log(`Servidor Node.js rodando em http://localhost:${PORT}`);
});
