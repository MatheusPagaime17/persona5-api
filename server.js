require('dotenv').config();

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 3000;
const DATA_PATH = process.env.DATA_PATH;

// Middleware
app.use(express.json());

// Função segura para carregar JSON
function loadPersonaData() {
    try {
        const fullPath = path.resolve(DATA_PATH);

        if (!fs.existsSync(fullPath)) {
            throw new Error('Arquivo de dados não encontrado.');
        }

        const rawData = fs.readFileSync(fullPath, 'utf-8');

        const parsedData = JSON.parse(rawData);

        if (!Array.isArray(parsedData)) {
            throw new Error('Formato inválido: esperado um array.');
        }

        return parsedData;
    } catch (error) {
        console.error('Erro ao carregar dados:', error.message);
        return [];
    }
}

// Rota principal
app.get('/', (req, res) => {
    res.send('Persona 5 API está rodando!');
});

// Buscar todas as personas
app.get('/personas', (req, res) => {
    const personas = loadPersonaData();
    res.json(personas);
});

// Buscar persona por nome
app.get('/personas/:name', (req, res) => {
    const personas = loadPersonaData();

    const persona = personas.find(
        p => p.name.toLowerCase() === req.params.name.toLowerCase()
    );

    if (!persona) {
        return res.status(404).json({
            error: 'Persona não encontrada'
        });
    }

    res.json(persona);
});

// Middleware de erro
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        error: 'Erro interno do servidor'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});