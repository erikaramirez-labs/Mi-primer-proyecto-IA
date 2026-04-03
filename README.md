# Mi Primer Proyecto IA 🤖

Aplicación fullstack con **Python (FastAPI)** + **React** con login de Google (modo demo).

## Estructura

```
mi primer proyecto IA/
├── backend/          ← API en Python
│   ├── main.py
│   └── requirements.txt
└── frontend/         ← UI en React
    └── src/
        ├── pages/Login.tsx
        ├── pages/Home.tsx
        └── context/AuthContext.tsx
```

---

## Requisitos previos

### Node.js (para el frontend React)
Descárgalo en: https://nodejs.org  → versión LTS

### Python ya está instalado ✅

---

## Cómo correr el proyecto

### 1. Backend (Python)

```bash
cd "mi primer proyecto IA/backend"

# Crear entorno virtual
python3 -m venv venv
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Iniciar servidor
uvicorn main:app --reload
```
> API corriendo en http://localhost:8000

---

### 2. Frontend (React)

En otra terminal:

```bash
cd "mi primer proyecto IA/frontend"

npm install
npm run dev
```
> App corriendo en http://localhost:5173

---

## Cómo funciona el login

El login simula Google OAuth con **datos mock**. Tienes 2 usuarios de prueba:

| Usuario       | Simula token           |
|---------------|------------------------|
| Maria García  | mock_google_token_123  |
| Carlos López  | mock_google_token_456  |

Haz clic en cualquier botón → se autentica → ¡Hola Mundo! 🌍
