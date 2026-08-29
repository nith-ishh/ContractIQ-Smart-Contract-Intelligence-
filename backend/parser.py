import fitz  # PyMuPDF library for PDF text extraction
import os
from typing import Dict, Any, List

def parse_pdf_pymupdf(file_path: str) -> Dict[str, Any]:
    """
    Extracts text page-by-page from PDF files using PyMuPDF (fitz).
    """
    doc = fitz.open(file_path)
    pages = []
    full_text = ""

    for page_num in range(len(doc)):
        page = doc.load_page(page_num)
        text = page.get_text("text")
        full_text += f"\n--- Page {page_num + 1} ---\n" + text
        pages.append({
            "page_number": page_num + 1,
            "text": text
        })

    doc.close()
    return {
        "filename": os.path.basename(file_path),
        "total_pages": len(pages),
        "raw_text": full_text,
        "pages": pages
    }

def parse_docx_python_docx(file_path: str) -> Dict[str, Any]:
    """
    Extracts text from DOCX files using python-docx.
    """
    import docx
    doc = docx.Document(file_path)
    full_text = "\n".join([p.text for p in doc.paragraphs if p.text.strip()])
    return {
        "filename": os.path.basename(file_path),
        "total_pages": 1,
        "raw_text": full_text,
        "pages": [{"page_number": 1, "text": full_text}]
    }

def parse_contract_document(file_path: str) -> Dict[str, Any]:
    """
    Entry point for document parsing using PyMuPDF for PDF and python-docx for DOCX.
    """
    ext = os.path.splitext(file_path)[1].lower()
    if ext == ".pdf":
        return parse_pdf_pymupdf(file_path)
    elif ext in [".docx", ".doc"]:
        return parse_docx_python_docx(file_path)
    else:
        # Fallback text reading
        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            text = f.read()
        return {
            "filename": os.path.basename(file_path),
            "total_pages": 1,
            "raw_text": text,
            "pages": [{"page_number": 1, "text": text}]
        }
