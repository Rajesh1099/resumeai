import json
import logging
from typing import Dict, Any, Optional, List

def analyze_resume(llm, resume_text: str, job_description: str) -> Dict[str, Any]:
    """
    Analyze a resume against a job description to determine ATS compatibility.
    
    Args:
        llm: The language model to use for analysis
        resume_text: The text content of the resume
        job_description: The text content of the job description
        
    Returns:
        Dict containing analysis results including score and suggestions
    """
    try:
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
        """
        
        # Get response from LLM
        response = llm(prompt)
        
        # Process the response
        try:
            result = json.loads(response)
            return result
        except json.JSONDecodeError:
            logging.error("Failed to parse LLM response as JSON")
            # Return a structured response even if parsing fails
            return {
                "score": 0,
                "matching_keywords": [],
                "missing_keywords": [],
                "suggestions": ["Error processing resume. Please try again."],
                "formatting_assessment": "Could not assess formatting",
                "strengths": [],
                "weaknesses": ["Could not properly analyze the resume"]
            }
    
    except Exception as e:
        logging.error(f"Error in analyze_resume: {str(e)}")
        return {
            "score": 0,
            "error": str(e),
            "message": "An error occurred during resume analysis"
        }
    
def modify_resume(llm, resume_text: str, job_description: str, template_id: Optional[str] = None) -> Dict[str, Any]:
    """
    Modify a resume to improve its ATS compatibility based on a job description.
    
    Args:
        llm: The language model to use for modification
        resume_text: The text content of the resume
        job_description: The text content of the job description
        template_id: Optional template ID to use for formatting
        
    Returns:
        Dict containing the modified resume and other information
    """
    try:
        # Create prompt for the LLM
        template_instruction = ""
        if template_id:
            template_instruction = f"Use template style {template_id} for formatting the resume."
        
        prompt = f"""
        You are an expert ATS (Applicant Tracking System) resume optimizer. Your task is to modify the provided resume to make it more ATS-friendly for the given job description.
        
        JOB DESCRIPTION:
        {job_description}
        
        ORIGINAL RESUME:
        {resume_text}
        
        {template_instruction}
        
        Please rewrite the resume to optimize it for ATS compatibility. Make sure to:
        1. Include relevant keywords from the job description
        2. Improve formatting for better ATS readability
        3. Highlight relevant skills and experiences
        4. Use bullet points effectively
        5. Maintain the original information but present it in a more ATS-friendly way
        
        Return your response as a JSON object with the following keys:
        - modified_resume: The full text of the modified resume
        - improvements: A list of improvements made
        - template_used: The template style used (if applicable)
        """
        
        # Get response from LLM
        response = llm(prompt)
        
        # Process the response
        try:
            result = json.loads(response)
            return result
        except json.JSONDecodeError:
            logging.error("Failed to parse LLM response as JSON")
            # Return a structured response even if parsing fails
            return {
                "modified_resume": resume_text,
                "improvements": ["Error processing resume. No modifications made."],
                "template_used": template_id or "none"
            }
    
    except Exception as e:
        logging.error(f"Error in modify_resume: {str(e)}")
        return {
            "error": str(e),
            "message": "An error occurred during resume modification"
        }    