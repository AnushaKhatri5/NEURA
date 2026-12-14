# app/core/security.py (password and token tools)

from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash
from app.core.config import settings

_hasher = PasswordHash.recommended()

def hash_password(plain: str) -> str:   #scrambles password for storing
    return _hasher.hash(plain)

def verify_password(plain: str, hashed: str) -> bool:  #checks typed password against scrambled password
    return _hasher.verify(plain, hashed)

def create_access_token(user_id: str, role: str) -> str: # makes signed login token with user id, role and expiry
    expire = datetime.now(timezone.utc) + timedelta(minutes=settings.access_token_expire_minutes)
    payload = {
        "sub": user_id,
        "role": role,
        "exp": expire
    }
    return jwt.encode(payload, settings.secret_key, algorithm=settings.algorithm)