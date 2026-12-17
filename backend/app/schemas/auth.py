# app/schemas/auth.py

from pydantic import BaseModel, EmailStr, ConfigDict
import uuid

class RegisterIn(BaseModel):
    name: str
    email: EmailStr  # EmailStr rejects text that is not an email
    password: str

class UserOut(BaseModel): # what we show about a user
    model_config = ConfigDict(from_attributes=True) # true->lets pydantic read a db object instead f a dictionary
    id: uuid.UUID
    name: str
    email: EmailStr
    role: str

class TokenOut(BaseModel): #access token
    access_token: str
    token_type: str 