<div align="center">

```text
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║     ♠   P E R S O N A  5  A P I   ♦                      ║
║         Persona Compendium — P5 Royal                    ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
```

![status](https://img.shields.io/badge/STATUS-ONLINE-red?style=flat-square\&labelColor=000000)
![method](https://img.shields.io/badge/METHOD-READ--ONLY-black?style=flat-square\&labelColor=cc0000)
![format](https://img.shields.io/badge/FORMAT-JSON-red?style=flat-square\&labelColor=000000)
![host](https://img.shields.io/badge/HOST-RENDER-black?style=flat-square\&labelColor=cc0000)

</div>

---

## OVERVIEW

> *"You touched the filth of the world and awakened to the truth..."*

The **Persona 5 API** is a read-only REST API that provides detailed data about Personas from *Persona 5 Royal*.

It works as a **Persona Compendium** accessible through HTTP, designed for both developers and fans of the series.

Each Persona includes:

* `arcana` `base stats` `resistances` `weaknesses` `traits` `starting level`

> ⚠️ Fusion recipes, skill sets, negotiations, and drops are not included.

---

## FEATURES

| ♦ | Feature                                   |
| - | ----------------------------------------- |
| ✦ | Lists all Personas from P5 Royal          |
| ✦ | Search by specific name                   |
| ✦ | Simple REST architecture                  |
| ✦ | JSON responses                            |
| ✦ | Publicly hosted API                       |
| ✦ | Easy to integrate — perfect for beginners |

---

## TECH

```text
  ┌─────────────────────────────┐
  │  Runtime   →  Node.js       │
  │  Framework →  Express.js    │
  │  Database  →  JSON          │
  │  Hosting   →  Render        │
  └─────────────────────────────┘
```

---

## HOW TO USE

All requests are made using `GET`. Use a browser, Postman, Insomnia, or any HTTP client.

**Base URL:**

```text
https://mpppersona5-api.onrender.com
```

---

## ENDPOINTS

### `GET /`

> Returns the API status.

```json
{ "status": "API online" }
```

---

### `GET /personas/`

> Returns all Personas from the database.

```text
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

### `GET /personas/{name}`

> Returns data for a specific Persona.

```text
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

**Persona not found:**

```json
{ "error": "Persona not found" }
```

---

## SCHEMA

| Field       | Type   | Description          |
| ----------- | ------ | -------------------- |
| `name`      | string | Persona name         |
| `arcana`    | string | Persona Arcana       |
| `level`     | number | Starting level       |
| `trait`     | string | Persona trait        |
| `strength`  | number | Base Strength stat   |
| `magic`     | number | Base Magic stat      |
| `endurance` | number | Base Endurance stat  |
| `agility`   | number | Base Agility stat    |
| `luck`      | number | Base Luck stat       |
| `weak`      | array  | Elemental weaknesses |
| `resists`   | array  | Resistances          |
| `nullifies` | array  | Nullified elements   |
| `reflects`  | array  | Reflected elements   |
| `absorbs`   | array  | Absorbed elements    |

---

## EXAMPLES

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

## ABOUT THE DATA

The data was collected from Persona and Megami Tensei community resources and Wiki, as well as references from the game itself.
This project was created for educational purposes at **São Judas Tadeu University**.

> All Persona/Megami Tensei-related content belongs to **Atlus Co., Ltd.**
> This project is not affiliated with Atlus in any way.
> PLEASE DON'T SUE ME.

---

<div align="center">

```text
♠ ♥ ♣ ♦
```

*Created by **Matheus Pagaime***
*Based on [persona-compendium](https://github.com/luyluish/persona-compendium) by luyluish*


![Take your time](https://i.pinimg.com/originals/78/96/d7/7896d7e77eced1dde1f90ddcb7a5c54f.gif)

# License

This project is licensed under the MIT License.

</div>
