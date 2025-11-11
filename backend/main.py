import json
import logging
import os
import shutil
import re
from pathlib import Path
from tempfile import NamedTemporaryFile
import requests
import uvicorn
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from templates import get_template, get_all_templates
import google.generativeai as genai

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
)

# Check for required environment variables
if not os.getenv("GOOGLE_API_KEY"):
    logging.warning("GOOGLE_API_KEY not found in environment variables.")
    print("Warning: GOOGLE_API_KEY not found. Some features may not work correctly.")
else:
    # Configure Google Gemini API
    genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

app = FastAPI(title="AI Resume Analyzer API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create static directory if it doesn't exist
os.makedirs("static/templates", exist_ok=True)

# Mount the static files directory
app.mount("/static", StaticFiles(directory="static"), name="static")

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

def call_gemini_api(prompt, system_prompt=None):
    """Call the Google Gemini API with a prompt."""
    try:
        logging.info(f"Sending request to Google Gemini API")
        
        # Configure the model
        model = genai.GenerativeModel(
            model_name="gemini-1.5-pro",
            generation_config={
                "temperature": 0.3,
                "top_p": 0.9,
                "max_output_tokens": 4096,
            }
        )
        
        # Prepare the full prompt with system instructions
        full_prompt = f"{system_prompt}\n\n{prompt}" if system_prompt else prompt
        
        # Generate response
        response = model.generate_content(full_prompt)
        
        # Return the text response
        return response.text
    except Exception as e:
        logging.error(f"Error calling Google Gemini API: {e}")
        return f"Error: {str(e)}"

def extract_json_from_text(text):
    """Extract JSON from text that might contain additional content."""
    try:
        # First try direct JSON parsing
        return json.loads(text)
    except json.JSONDecodeError:
        # Try to find JSON object in the text
        try:
            # Look for patterns like: ```json {...} ``` or just {...}
            json_pattern = r'```(?:json)?\s*({[\s\S]*?})\s*```|({[\s\S]*})'
            match = re.search(json_pattern, text)
            if match:
                json_str = match.group(1) or match.group(2)
                return json.loads(json_str)
        except (json.JSONDecodeError, AttributeError):
            pass
        
        # If all else fails, return None
        return None

@app.get("/")
async def root():
    return {"message": "Welcome to AI Resume Analyzer API"}

@app.post("/analyze")
async def analyze_resume_endpoint(
    resume: UploadFile = File(...),
    job_description: str = Form(...)
):
    try:
        # Create a temporary file to store the uploaded resume
        suffix = Path(resume.filename).suffix
        with NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
            shutil.copyfileobj(resume.file, tmp)
            tmp_path = tmp.name
        
        # Extract text from the resume file
        resume_text = extract_text_from_file(tmp_path)
        
        # Clean up the temporary file
        os.unlink(tmp_path)
        
        if not resume_text:
            raise HTTPException(status_code=400, detail="Could not extract text from the resume")
        
        # System prompt for Gemini
        system_prompt = "You are an AI Resume Analyzer specialized in evaluating resumes for ATS compatibility. Always respond with valid JSON."
        
        # Create prompt for the LLM
        prompt = f"""
        You are an expert ATS (Applicant Tracking System) resume analyzer. Your task is to analyze the resume against the job description provided and give a detailed assessment.
        
        JOB DESCRIPTION:
        {job_description}
        
        RESUME:
        {resume_text}
        
        Please provide the following in JSON format:
        1. An ATS compatibility score from 0-100
        2. Key matching keywords found in both the resume and job description
        3. Missing keywords that are in the job description but not in the resume
        4. Detailed suggestions for improving the resume's ATS compatibility
        5. Assessment of the resume's formatting and structure
        6. Overall strengths and weaknesses
        
        Format your response as a valid JSON object with the following keys:
        - score: number
        - matching_keywords: array of strings
        - missing_keywords: array of strings
        - suggestions: array of strings
        - formatting_assessment: string
        - strengths: array of strings
        - weaknesses: array of strings
        
        IMPORTANT: Your entire response must be a valid JSON object. Do not include any explanatory text before or after the JSON.
        """
        
        # Get response from Gemini
        response = call_gemini_api(prompt, system_prompt)
        
        # Log the raw response for debugging
        logging.info(f"Raw API response (first 200 chars): {response[:200]}...")
        
        # Process the response
        try:
            # Try to extract JSON from the response
            result = extract_json_from_text(response)
            
            if result:
                result["original_resume"] = resume_text
                return JSONResponse(content=result)
            else:
                raise json.JSONDecodeError("No valid JSON found", response, 0)
                
        except json.JSONDecodeError:
            logging.error("Failed to parse LLM response as JSON")
            # Return a structured response even if parsing fails
            return JSONResponse(content={
                "score": 0,
                "matching_keywords": [],
                "missing_keywords": [],
                "suggestions": ["Error processing resume. Please try again."],
                "formatting_assessment": "Could not assess formatting",
                "strengths": [],
                "weaknesses": ["Could not properly analyze the resume"],
                "original_resume": resume_text
            })
    
    except Exception as e:
        logging.error(f"Error analyzing resume: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error analyzing resume: {str(e)}")

@app.post("/modify")
async def modify_resume_endpoint(
    resume: UploadFile = File(...),
    job_description: str = Form(...),
    template_id: str = Form(None)
):
    try:
        # Create a temporary file to store the uploaded resume
        suffix = Path(resume.filename).suffix
        with NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
            shutil.copyfileobj(resume.file, tmp)
            tmp_path = tmp.name
        
        # Extract text from the resume file
        resume_text = extract_text_from_file(tmp_path)
        
        # Clean up the temporary file
        os.unlink(tmp_path)
        
        if not resume_text:
            raise HTTPException(status_code=400, detail="Could not extract text from the resume")
        
        # Get template information
        template = get_template(template_id) if template_id else get_template("professional")
        template_name = template["name"]
        format_guide = template["format_guide"]
        
        # System prompt for Gemini
        system_prompt = "You are an AI Resume Optimizer specialized in creating ATS-friendly resumes. Always respond with valid JSON."
        
        # Create prompt for the LLM
        prompt = f"""
        You are an expert ATS (Applicant Tracking System) resume optimizer. Your task is to modify the provided resume to make it more ATS-friendly for the given job description.
        
        JOB DESCRIPTION:
        {job_description}
        
        ORIGINAL RESUME:
        {resume_text}
        
        TEMPLATE FORMAT GUIDE:
        {format_guide}
        
        Please rewrite the resume to optimize it for ATS compatibility using the {template_name} template format guide above. Make sure to:
        1. Include relevant keywords from the job description
        2. Improve formatting for better ATS readability
        3. Highlight relevant skills and experiences
        4. Use bullet points effectively
        5. Maintain the original information but present it in a more ATS-friendly way
        6. Follow the structure of the template format guide
        
        Return your response as a JSON object with the following keys:
        - modified_resume: The full text of the modified resume
        - improvements: A list of improvements made
        - template_used: The template style used
        
        IMPORTANT: Your entire response must be a valid JSON object. Do not include any explanatory text before or after the JSON.
        """
        
        # Get response from Gemini
        response = call_gemini_api(prompt, system_prompt)
        
        # Log the raw response for debugging
        logging.info(f"Raw API response (first 200 chars): {response[:200]}...")
        
        # Process the response
        try:
            # Try to extract JSON from the response
            result = extract_json_from_text(response)
            
            if result:
                return JSONResponse(content=result)
            else:
                # If no JSON was found, try to use the raw response as the modified resume
                return JSONResponse(content={
                    "modified_resume": response,
                    "improvements": ["Resume was optimized for ATS compatibility."],
                    "template_used": template_name
                })
                
        except json.JSONDecodeError:
            logging.error("Failed to parse LLM response as JSON")
            # Return a structured response even if parsing fails
            return JSONResponse(content={
                "modified_resume": response,  # Use the raw response as the modified resume
                "improvements": ["Resume was optimized, but there was an error formatting the response."],
                "template_used": template_name
            })
    
    except Exception as e:
        logging.error(f"Error modifying resume: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error modifying resume: {str(e)}")

@app.get("/templates")
async def get_resume_templates():
    """Return a list of available resume templates"""
    return JSONResponse(content={"templates": get_all_templates()})

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)