from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Mi Primer Proyecto IA")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Datos mock de usuarios "de Google" ---
MOCK_USERS = {
    "mock_google_token_123": {
        "id": "g_001",
        "name": "Maria García",
        "email": "maria.garcia@gmail.com",
        "picture": "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
        "provider": "google",
    },
    "mock_google_token_456": {
        "id": "g_002",
        "name": "Carlos López",
        "email": "carlos.lopez@gmail.com",
        "picture": "https://api.dicebear.com/7.x/avataaars/svg?seed=carlos",
        "provider": "google",
    },
}


class GoogleTokenRequest(BaseModel):
    token: str


@app.post("/auth/google")
def google_login(body: GoogleTokenRequest):
    user = MOCK_USERS.get(body.token)
    if not user:
        raise HTTPException(status_code=401, detail="Token inválido")
    return {"user": user, "session_token": f"session_{user['id']}"}


@app.get("/")
def root():
    return {"message": "API de Mi Primer Proyecto IA funcionando"}
