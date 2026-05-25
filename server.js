require('dotenv').config();

const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

function loadPersonaData() {
    try {
        if (!process.env.PERSONA_DATA) {
            throw new Error("PERSONA_DATA não definida");
        }

        const data = JSON.parse(process.env.PERSONA_DATA);

        if (!Array.isArray(data)) {
            throw new Error("Formato inválido");
        }

        return data;
    } catch (error) {
        console.error("Erro:", error.message);
        return [];
    }
}

app.get('/', (req, res) => {
    res.send('Persona 5 API está rodando!');
});

app.get('/personas', (req, res) => {
    res.json(loadPersonaData());
});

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

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});