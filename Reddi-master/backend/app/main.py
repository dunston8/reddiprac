from fastapi import FastAPI, UploadFile, File
from docx import Document

from dotenv import load_dotenv
load_dotenv()

import os, openai, pdfplumber, uuid
from supabase import create_client, Client

# openai.api_key = os.getenv("OPENAI_API_KEY")
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

app = FastAPI()
UPLOAD_DIR = "uploads"



os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.get("/health")
def health():
    supabase.table(UPLOAD_DIR).select("*").limit(1).execute()
    return {"status": "ok"}


@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    # Read file contents
    contents = await file.read()
    
    # Upload to Supabase storage
    filename = f"{uuid.uuid4()}_{file.filename}"
    response = supabase.storage.from_("uploads").upload(filename, contents)
    
    if response.get("error"):
        return {"error": response["error"]["message"]}
    
    # Get public URL (optional)
    url = supabase.storage.from_("uploads").get_public_url(file.filename)
    
    return {"file_path": file.filename, "public_url": url["publicUrl"]}




def generate_lecture(text):
    response = openai.ChatCompletion.create(
        model="gpt-4",
        messages=[
            {"role": "system", "content": "You are an AI teacher assistant."},
            {"role": "user", "content": f"Generate a lecture outline from this text:\n{text}"}
        ],
        max_tokens=500
    )
    return response.choices[0].message.content

def extract_pdf_text(file_path):
    text = ""
    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            text += page.extract_text() + "\n"
    return text

def extract_docx_text(file_path):
    doc = Document(file_path)
    return "\n".join([p.text for p in doc.paragraphs])

@app.post("/generate")
async def generate(file_path: str):
    # parse the file
    if file_path.endswith(".pdf"):
        text = extract_pdf_text(file_path)
    elif file_path.endswith(".docx"):
        text = extract_docx_text(file_path)
    else:
        return {"error": "Unsupported file type"}
    
    lecture = generate_lecture(text)
    return {"lecture": lecture}