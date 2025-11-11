import os
import logging
from pathlib import Path

def extract_text_from_file(file_path):
    """Extract text from various file formats."""
    try:
        file_extension = Path(file_path).suffix.lower()
        
        if file_extension == '.txt':
            with open(file_path, 'r', encoding='utf-8') as file:
                return file.read()
        
        elif file_extension == '.docx':
            try:
                import docx2txt
                return docx2txt.process(file_path)
            except Exception as e:
                logging.error(f"Error extracting text from DOCX: {str(e)}")
                return None
        
        elif file_extension == '.pdf':
            try:
                from pypdf import PdfReader
                reader = PdfReader(file_path)
                text = ""
                for page in reader.pages:
                    text += page.extract_text() + "\n"
                return text
            except Exception as e:
                logging.error(f"Error extracting text from PDF: {str(e)}")
                return None
        
        else:
            logging.warning(f"Unsupported file format: {file_extension}")
            return None
    
    except Exception as e:
        logging.error(f"Error extracting text from file: {str(e)}")
        return None