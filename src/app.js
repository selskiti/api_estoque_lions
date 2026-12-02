import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send("Bem vindo a API de Estoque da Lions!");
});



export default app;