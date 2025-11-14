import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from app.routers import users, teams
from app.db import Base, engine

# Charger les variables d'environnement du fichier .env
load_dotenv()

# Récupération des variables utiles
FRONTEND_URL = os.getenv("FRONTEND_URL")

Base.metadata.create_all(bind=engine)

app = FastAPI()

# Middleware CORS pour autoriser le front à appeler l'API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(users.router)
app.include_router(teams.router)

@app.get("/")
async def root():
    return {
        "message": "Hello from FastAPI 🚀",
        "frontend_url": FRONTEND_URL
    }
