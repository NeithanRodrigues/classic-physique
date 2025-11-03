import express from "express";
import path from "path";

const app = express();
const PORT = 3000;

// Caminho absoluto da pasta 'public'
const publicPath = path.join(__dirname, "../public");

// Serve os arquivos estáticos (HTML, modelo, etc)
app.use(express.static(publicPath));

app.get("/", (req, res) => {
    res.sendFile(path.join(publicPath, "index.html"));
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
