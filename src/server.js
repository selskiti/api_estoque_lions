import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import conectarBanco from './config/database.js';
await conectarBanco();

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`API de Estoque da Lions rodando na porta ${PORT}`);
});