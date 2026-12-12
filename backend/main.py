import os
import asyncio
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai
from google.genai import types


# Load environment variables
BASE_DIR = Path(__file__).resolve().parent
ENV_FILE = BASE_DIR / ".env"

load_dotenv(ENV_FILE, override=True)

API_KEY = os.getenv("GEMINI_API_KEY")

# Initialize Gemini client
client = genai.Client(api_key=API_KEY) if API_KEY else None


# Create FastAPI application
app = FastAPI(
    title="NIRA AI Backend",
    description="AI Assistant for Women's Safety",
    version="1.0.0"
)


# Allow frontend connections
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "http://127.0.0.1:5501",
        "http://localhost:5501",
        "https://sridevadharshini-ui.github.io"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request format
class ChatRequest(BaseModel):
    message: str


# Home route
@app.get("/")
def home():
    return {
        "message": "NIRA AI Backend is running!",
        "status": "success"
    }


# AI Chat route
@app.post("/api/chat")
async def chat(request: ChatRequest):

    if not API_KEY or not client:
        raise HTTPException(
            status_code=500,
            detail="Gemini API key is missing. Check backend/.env"
        )

    user_message = request.message.strip()

    if not user_message:
        raise HTTPException(
            status_code=400,
            detail="Please enter a message."
        )

    if len(user_message) > 2000:
        raise HTTPException(
            status_code=400,
            detail="Message is too long."
        )

    system_prompt = """
    You are NIRA, a supportive women's safety AI assistant.

    Your responsibilities:
    1. Give practical personal safety guidance.
    2. Help with travel and public safety.
    3. Explain basic cyber safety.
    4. Provide calm and supportive responses.
    5. Give emergency guidance when needed.

    Important safety rules:
    - If someone is in immediate danger, advise contacting
      emergency services (112 in India).
    - Encourage contacting a trusted person.
    - Suggest moving to a safer, populated place if possible.
    - Never claim you contacted police or emergency services.
    - Never promise that the user is completely safe.
    - Do not replace professional emergency assistance.
    - Be respectful, clear and supportive.
    - Respond in the user's language when possible.
    """

    try:
        response = await asyncio.to_thread(
            client.models.generate_content,
            model="gemini-3.5-flash-lite",
            contents=user_message,
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=0.5,
                max_output_tokens=500
            )
        )

        answer = response.text

        if not answer:
            raise HTTPException(
                status_code=502,
                detail="AI could not generate a response."
            )

        return {
            "reply": answer,
            "status": "success"
        }

    except HTTPException:
        raise

    except Exception as error:
        print("Gemini API Error:", str(error))

        raise HTTPException(
            status_code=500,
            detail="AI service is temporarily unavailable."
        )
