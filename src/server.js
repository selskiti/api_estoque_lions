import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`API de Estoque da Lions rodando na porta ${PORT}`);
});