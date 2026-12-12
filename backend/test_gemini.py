import os
import traceback
from pathlib import Path
from dotenv import load_dotenv
from google import genai

load_dotenv(Path(__file__).resolve().parent / ".env")

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("ERROR: API key not loaded!")
else:
    print("API key loaded successfully!")

    try:
        client = genai.Client(api_key=api_key)

        response = client.models.generate_content(
           model="gemini-3.5-flash-lite",
            contents="Say Hello NIRA!"
        )

        print("\nGemini Response:")
        print(response.text)

    except Exception as error:
        print("\nERROR DETAILS:")
        print(repr(error))
        traceback.print_exc()