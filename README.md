<div align="center">

```
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║     ♠   P E R S O N A  5  A P I   ♦                      ║
║         Compêndio de Personas — P5 Royal                 ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
```

![status](https://img.shields.io/badge/STATUS-ONLINE-red?style=flat-square&labelColor=000000)
![method](https://img.shields.io/badge/METHOD-READ--ONLY-black?style=flat-square&labelColor=cc0000)
![format](https://img.shields.io/badge/FORMAT-JSON-red?style=flat-square&labelColor=000000)
![host](https://img.shields.io/badge/HOST-RENDER-black?style=flat-square&labelColor=cc0000)

</div>

---

## OVERVIEW

> *"Você tocou a sujeira do mundo e despertou para a verdade..."*

A **Persona 5 API** é uma REST API read-only que fornece dados detalhados sobre as Personas de *Persona 5 Royal*.

Funciona como um **Compêndio de Personas** acessível via HTTP, pensado para devs e fãs da série.

Cada Persona inclui:

- `arcana` `stats base` `resistências` `fraquezas` `traits` `nível inicial`

> ⚠️ Fusões, movesets, negociações e drops ainda não estão incluídos — mas estão planejados.

---

## FEATURES

| ♦ | Feature |
|---|---------|
| ✦ | Lista todas as Personas de P5 Royal |
| ✦ | Busca por nome específico |
| ✦ | Arquitetura REST simples |
| ✦ | Respostas em JSON |
| ✦ | API pública hospedada |
| ✦ | Fácil de integrar — perfeito para iniciantes |

---

## TECH

```
  ┌─────────────────────────────┐
  │  Runtime   →  Node.js       │
  │  Framework →  Express.js    │
  │  Banco     →  JSON          │
  │  Hosting   →  Render        │
  └─────────────────────────────┘
```

---

## COMO USAR

Todas as requisições são feitas via `GET`. Use o navegador, Postman, Insomnia ou qualquer cliente HTTP.

**Base URL:**
```
https://mpppersona5-api.onrender.com
```

---

## ENDPOINTS

### `GET /`
> Retorna o status da API.

```json
{ "status": "API online" }
```

---

### `GET /personas/`
> Retorna todas as Personas do banco de dados.

```
https://mpppersona5-api.onrender.com/personas/
```

```json
[
  {
    "name": "Arsene",
    "arcana": "Fool",
    "level": 1,
    "trait": "Pinch Anchor",
    "strength": 2,
    "magic": 2,
    "endurance": 2,
    "agility": 3,
    "luck": 1,
    "weak": ["Ice", "Bless"],
    "resists": ["Curse"],
    "nullifies": [],
    "reflects": [],
    "absorbs": []
  }
]
```

---

### `GET /personas/{nome}`
> Retorna os dados de uma Persona específica.

```
https://mpppersona5-api.onrender.com/personas/arsene
```

```json
{
  "name": "Arsene",
  "arcana": "Fool",
  "level": 1,
  "trait": "Pinch Anchor",
  "strength": 2,
  "magic": 2,
  "endurance": 2,
  "agility": 3,
  "luck": 1,
  "weak": ["Ice", "Bless"],
  "resists": ["Curse"],
  "nullifies": [],
  "reflects": [],
  "absorbs": []
}
```

**Persona não encontrada:**
```json
{ "error": "Persona não encontrada" }
```

---

## SCHEMA

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `name` | string | Nome da Persona |
| `arcana` | string | Arcana da Persona |
| `level` | number | Nível inicial |
| `trait` | string | Trait da Persona |
| `strength` | number | Stat base de força |
| `magic` | number | Stat base de magia |
| `endurance` | number | Stat base de resistência |
| `agility` | number | Stat base de agilidade |
| `luck` | number | Stat base de sorte |
| `weak` | array | Fraquezas elementais |
| `resists` | array | Resistências |
| `nullifies` | array | Elementos nulificados |
| `reflects` | array | Elementos refletidos |
| `absorbs` | array | Elementos absorvidos |

---

## EXEMPLOS

**JavaScript**
```js
fetch("https://mpppersona5-api.onrender.com/personas/arsene")
  .then(res => res.json())
  .then(data => console.log(data));
```

**Python**
```python
import requests

response = requests.get("https://mpppersona5-api.onrender.com/personas/arsene")
print(response.json())
```

---

## ♦ FUTURAS FEATURES

```
  [ ] Receitas de fusão          [ ] Filtro por Arcana
  [ ] Skills e movesets          [ ] Paginação
  [ ] Descrições de Personas     [ ] Documentação Swagger
  [ ] Filtros de busca           [ ] Versionamento de API
```

---

## SOBRE OS DADOS

Os dados foram coletados de recursos das comunidades Persona e Megami Tensei e referências do próprio jogo.  
Projeto criado para fins educacionais na **Universidade São Judas Tadeu**.

> Todo o conteúdo relacionado a Persona/Megami Tensei pertence à **Atlus Co., Ltd.**  
> Este projeto não é afiliado à Atlus de nenhuma forma.
> NÃO ME PROCESSEM.

---

<div align="center">

```
♠ ♥ ♣ ♦
```

*Criado por **Matheus Pagaime***  
*Baseado em [persona-compendium](https://github.com/luyluish/persona-compendium) por luyluish*
# License

This project is licensed under the MIT License.
</div>
