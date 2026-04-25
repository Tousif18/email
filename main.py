from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from classifier import predict_intent
from generator import generate_response
from utils import clean_email

app = FastAPI(title="Email Response Automation API")
BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = BASE_DIR / "public"

app.mount("/public", StaticFiles(directory=PUBLIC_DIR), name="public")


class EmailRequest(BaseModel):
    email: str


@app.get("/")
def root():
    return FileResponse(PUBLIC_DIR / "index.html")


@app.post("/generate-reply")
def generate_reply(request: EmailRequest):
    cleaned = clean_email(request.email)
    intent = predict_intent(cleaned)
    reply = generate_response(cleaned, intent)

    return {"intent": intent, "reply": reply}
