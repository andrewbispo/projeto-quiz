const express = require("express");
const path = require("path");

const app = express();

// Isso serve todos os seus arquivos (CSS, JS, Imagens) automaticamente
// Você não precisa criar rotas para cada arquivo!
app.use(express.static(path.join(__dirname, "public")));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Site rodando em http://localhost:${PORT}`);
});