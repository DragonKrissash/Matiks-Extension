from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Page(BaseModel):
    url: str

@app.post("/analyze")
def analyze(page: Page):
    url = page.url

    # AI / scraping logic goes here
    result = f"Received URL: {url}"

    return {"summary": result}