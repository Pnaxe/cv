from io import BytesIO

from docx import Document
from pypdf import PdfReader


def extract_text_from_upload(file_name: str, content: bytes) -> str:
    extension = file_name.lower().split(".")[-1]

    if extension == "pdf":
        reader = PdfReader(BytesIO(content))
        return "\n".join(page.extract_text() or "" for page in reader.pages).strip()

    if extension == "docx":
        document = Document(BytesIO(content))
        return "\n".join(paragraph.text for paragraph in document.paragraphs).strip()

    return content.decode("utf-8", errors="ignore").strip()

