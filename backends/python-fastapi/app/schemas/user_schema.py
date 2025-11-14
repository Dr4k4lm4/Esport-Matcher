from pydantic import BaseModel, EmailStr

# ✅ Requête d'inscription
class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str

# ✅ Réponse quand on retourne un user
class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr

    class Config:
        from_attributes = True

class LoginRequest(BaseModel):
    username: str
    password: str