# Persona 5 API

<img src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExamUxZGZqcnFncTlrbzdwMGxqdW94OXg1bXpudXZkbDA2N2ZiZmI5cSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/OovKvQaKzwzLy/giphy.gif" alt="banner gif">



## Table of Contents

- Overview
- Features
- Tech Used
- How to Use
- API Endpoints
- About the Data
- Future Features
- Disclaimer

---

# ♠️ Overview

Persona 5 API is a read-only REST API that provides detailed information about Personas from Persona 5 Royal.

Its purpose is to serve as an accessible and easy-to-use "Persona compendium", allowing developers and fans to retrieve information about Personas through simple HTTP requests.

Each Persona contains several important in-game attributes, including:

- Arcana
- Base stats
- Resistances
- Weaknesses
- Traits
- Levels
- And more

The API currently focuses on Persona data only and does not yet include:

- Fusion recipes
- Skill movesets
- Negotiation data
- Item drops
- Prices

These may be added in future updates.

---

# ♥️ Features

- List all Personas from Persona 5 Royal
- Query specific Personas by name
- Simple REST architecture
- JSON responses
- Public hosted API
- Lightweight and easy to integrate
- Beginner-friendly endpoints

---

# ♣️ Tech Used

- Node.js
- Express.js
- JSON Database
- Render Hosting

---

# ♦️ How to Use

As a read-only API, all requests are made using the `GET` method.

Simply access one of the endpoints using your browser, Postman, Insomnia or any HTTP client to receive a JSON response.

## Base URL

```txt
https://mpppersona5-api.onrender.com
```

---

# About the Data

The data used in this API was gathered from various Persona/Megami Tensei community resources and in-game references.

This project was created for educational and entertainment purposes only.

All Persona/Megami Tensei related content belongs to Atlus Co., Ltd.

No copyright infringement intended.

---

# 👁️‍🗨️ API Endpoints

There are currently three main endpoints available:

---

# `/`

Root endpoint.

Returns the API status.

## Example Request

```http
GET /
```

## Example Response

```json
{
  "status": "API online"
}
```

---

# `/personas/`

Returns a complete list of all Personas available in the database.

## Example Request

```http
GET /personas/
```

## Example URL

```txt
https://mpppersona5-api.onrender.com/personas/
```

## Example Response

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
    "weak": [
      "Ice",
      "Bless"
    ],
    "resists": [
      "Curse"
    ],
    "nullifies": [],
    "reflects": [],
    "absorbs": []
  }
]
```

---

# `/personas/{persona-name}`

Returns data for a single Persona.

## Example Request

```http
GET /personas/arsene
```

## Example URL

```txt
https://mpppersona5-api.onrender.com/personas/arsene
```

## Example Response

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
  "weak": [
    "Ice",
    "Bless"
  ],
  "resists": [
    "Curse"
  ],
  "nullifies": [],
  "reflects": [],
  "absorbs": []
}
```

---

# JSON Structure

Below is a brief explanation of each JSON field:

| Field | Description |
|---|---|
| name | Persona name |
| arcana | Persona arcana |
| level | Starting level |
| trait | Persona trait |
| strength | Base strength stat |
| magic | Base magic stat |
| endurance | Base endurance stat |
| agility | Base agility stat |
| luck | Base luck stat |
| weak | Weaknesses |
| resists | Resistances |
| nullifies | Nullified elements |
| reflects | Reflected elements |
| absorbs | Absorbed elements |

---

# Error Responses

## Persona not found

If the requested Persona does not exist:

```json
{
  "error": "Persona não encontrada"
}
```

---

# Example Usage

## JavaScript Fetch

```js
fetch("https://mpppersona5-api.onrender.com/personas/arsene")
  .then(response => response.json())
  .then(data => console.log(data));
```

---

## Python

```python
import requests

response = requests.get(
    "https://mpppersona5-api.onrender.com/personas/arsene"
)

print(response.json())
```

---

# Future Features

Planned future additions:

- Fusion recipes
- Skills and movesets
- Persona descriptions
- Search filters
- Arcana filtering
- Pagination
- Swagger documentation
- API versioning

---

# Disclaimer

Persona 5 API was created for educational and personal project purposes only at Universidade São Judas Tadeu.

Persona, Shin Megami Tensei and all related assets belong to Atlus Co., Ltd.

This project is not affiliated with Atlus in any way.

---

# Author

Created by Matheus Pagaime based on https://github.com/luyluish/persona-compendium from luyluish