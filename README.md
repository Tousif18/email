# Email Response Automation MVP (FastAPI)

This MVP helps teams handle high-volume customer emails by:

- Cleaning incoming email text
- Predicting customer intent
- Generating a professional draft response

## Tech Stack

- Python
- FastAPI
- Uvicorn

## Project Files

- `main.py` - FastAPI app and endpoints
- `classifier.py` - keyword-based intent prediction
- `generator.py` - response template generation
- `utils.py` - email cleaning helper

## Run Locally

1. Create and activate a virtual environment (optional but recommended):

   ```bash
   python -m venv .venv
   .venv\Scripts\activate
   ```

2. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

3. Start the API:

   ```bash
   uvicorn main:app --reload
   ```

4. Open:

- API root: [http://127.0.0.1:8000/](http://127.0.0.1:8000/)
- Swagger docs: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

## API

### POST `/generate-reply`

Request body:

```json
{
  "email": "I was charged twice and need help."
}
```

Response:

```json
{
  "intent": "refund_request",
  "reply": "Hello,\n\nThank you for reaching out.\nI understand your concern regarding the charge..."
}
```

## MVP Notes

- Intent detection is keyword-based for speed and simplicity.
- Response generation uses template text mapped to intent.
- Next step: integrate an LLM for richer, context-aware replies.
