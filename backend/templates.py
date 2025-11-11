"""
Resume templates for the AI Resume Analyzer.
These templates provide formatting guidance for the AI when optimizing resumes.
"""

TEMPLATES = {
    "professional": {
        "id": "professional",
        "name": "Professional",
        "description": "A clean, traditional template suitable for corporate roles",
        "preview_url": "/static/templates/professional.png",
        "format_guide": """
# FULL NAME
Email: email@example.com | Phone: (123) 456-7890 | LinkedIn: linkedin.com/in/username | Location: City, State

## PROFESSIONAL SUMMARY
Concise 3-4 line summary highlighting years of experience, key skills, and notable achievements relevant to the target position.

## WORK EXPERIENCE

### Company Name, City, State
**Job Title** | MM/YYYY - MM/YYYY
- Accomplishment using action verb, quantifiable result, and how it benefited the company
- Accomplishment using action verb, quantifiable result, and how it benefited the company
- Accomplishment using action verb, quantifiable result, and how it benefited the company

### Previous Company Name, City, State
**Job Title** | MM/YYYY - MM/YYYY
- Accomplishment using action verb, quantifiable result, and how it benefited the company
- Accomplishment using action verb, quantifiable result, and how it benefited the company
- Accomplishment using action verb, quantifiable result, and how it benefited the company

## EDUCATION

**Degree Name** | University Name | MM/YYYY
- Relevant coursework: Course 1, Course 2, Course 3
- Academic achievements or honors (if applicable)

## SKILLS
- Technical Skills: List relevant technical skills
- Soft Skills: List relevant soft skills
- Languages: List language proficiencies (if applicable)
- Certifications: List relevant certifications (if applicable)
        """
    },
    
    "modern": {
        "id": "modern",
        "name": "Modern",
        "description": "A contemporary template with a creative touch",
        "preview_url": "/static/templates/modern.png",
        "format_guide": """
# FULL NAME
-----------------------------------------
📧 email@example.com | 📱 (123) 456-7890 | 🔗 linkedin.com/in/username | 📍 City, State

## ABOUT ME
Engaging personal brand statement highlighting unique value proposition, passion, and career focus.

## EXPERTISE
- Key Skill Area 1
- Key Skill Area 2
- Key Skill Area 3
- Key Skill Area 4

## PROFESSIONAL JOURNEY

### JOB TITLE | Company Name | MM/YYYY - MM/YYYY
✓ Key achievement with measurable impact
✓ Key achievement with measurable impact
✓ Key achievement with measurable impact

### JOB TITLE | Company Name | MM/YYYY - MM/YYYY
✓ Key achievement with measurable impact
✓ Key achievement with measurable impact
✓ Key achievement with measurable impact

## PROJECTS
### Project Name
Brief description of project, technologies used, and outcomes achieved.

### Project Name
Brief description of project, technologies used, and outcomes achieved.

## EDUCATION & CREDENTIALS
**Degree Name** - University Name (YYYY)
**Certification Name** - Issuing Organization (YYYY)

## TECHNICAL TOOLKIT
Programming: List relevant languages
Tools: List relevant tools
Platforms: List relevant platforms
        """
    },
    
    "technical": {
        "id": "technical",
        "name": "Technical",
        "description": "A template optimized for technical roles with emphasis on skills",
        "preview_url": "/static/templates/technical.png",
        "format_guide": """
# FULL NAME
Email: email@example.com | Phone: (123) 456-7890 | GitHub: github.com/username | LinkedIn: linkedin.com/in/username | Location: City, State

## TECHNICAL SKILLS
- Languages: List programming languages (e.g., Python, Java, JavaScript)
- Frameworks/Libraries: List relevant frameworks (e.g., React, Django, TensorFlow)
- Tools & Platforms: List relevant tools (e.g., Docker, AWS, Git)
- Databases: List database technologies (e.g., PostgreSQL, MongoDB)
- Methodologies: List methodologies (e.g., Agile, CI/CD, TDD)

## PROFESSIONAL EXPERIENCE

### Company Name, City, State
**Job Title** | MM/YYYY - MM/YYYY
- Technical accomplishment with specific technologies used and quantifiable results
- Technical accomplishment with specific technologies used and quantifiable results
- Technical accomplishment with specific technologies used and quantifiable results

### Previous Company Name, City, State
**Job Title** | MM/YYYY - MM/YYYY
- Technical accomplishment with specific technologies used and quantifiable results
- Technical accomplishment with specific technologies used and quantifiable results
- Technical accomplishment with specific technologies used and quantifiable results

## PROJECTS

### Project Name | [Link to GitHub/Demo]
- Brief description of the project, problem solved, and technologies used
- Key features implemented and technical challenges overcome
- Results or impact of the project

### Project Name | [Link to GitHub/Demo]
- Brief description of the project, problem solved, and technologies used
- Key features implemented and technical challenges overcome
- Results or impact of the project

## EDUCATION

**Degree Name** | University Name | MM/YYYY
- Relevant coursework: Course 1, Course 2, Course 3
- GPA (if notable) and academic achievements

## CERTIFICATIONS
- Certification Name, Issuing Organization, Date
- Certification Name, Issuing Organization, Date
        """
    },
    
    "concise_professional": {
        "id": "concise_professional",
        "name": "Concise Professional",
        "description": "A focused, compact template highlighting key experiences and skills",
        "preview_url": "/static/templates/concise_professional.png",
        "format_guide": """
# FULL NAME
Phone: (123) 456-7890 | Email: email@example.com

## EDUCATION
University Name, Location
Degree in Field of Study | MM/YYYY – MM/YYYY

## EXPERIENCE
Job Title | MM/YYYY – Present
Company Name, Location
• Key accomplishment with specific technologies or methodologies used
• Key accomplishment with specific technologies or methodologies used
• Key accomplishment with specific technologies or methodologies used
• Key accomplishment with specific technologies or methodologies used
• Key accomplishment with specific technologies or methodologies used

## PROJECTS
• Project Name (Technologies Used): Brief description of the project including key features developed and results achieved.
• Project Name (Technologies Used): Brief description of the project including key features developed and results achieved.

## TECHNICAL SKILLS
Programming Languages: List languages
Database Management: List database technologies
Web Technologies: List web technologies
Tools & Platforms: List relevant tools and platforms

## CERTIFICATIONS
• Certification Name – Issuing Organization
• Certification Name – Issuing Organization
        """
    },
    
    "clean_minimalist": {
        "id": "clean_minimalist",
        "name": "Clean Minimalist",
        "description": "A clean, minimalist template with clear section dividers",
        "preview_url": "/static/templates/clean_minimalist.png",
        "format_guide": """
# FULL NAME
Professional Title | Specialization Areas
Location | email@example.com | Phone Number | LinkedIn URL

## PROFESSIONAL SUMMARY
Concise paragraph describing your professional background, expertise, and key strengths. Focus on quantifiable achievements and industry-specific skills that align with the target position.

## WORK EXPERIENCE

### Job Title
Company Name, Location | MM/YYYY – Present
• Achievement with specific metrics and results (e.g., percentage improvements, revenue impact)
• Achievement with specific metrics and results
• Achievement with specific metrics and results

### Previous Job Title
Company Name, Location | MM/YYYY – MM/YYYY
• Achievement with specific metrics and results
• Achievement with specific metrics and results
• Achievement with specific metrics and results

## EDUCATION

### Degree Name
University Name, Location | Graduated: YYYY

## SKILLS
• Skill Category: List specific skills
• Skill Category: List specific skills

## CERTIFICATIONS
• Certification Name
• Certification Name
• Certification Name
        """
    }
}

def get_template(template_id):
    """Get a template by ID."""
    return TEMPLATES.get(template_id, TEMPLATES["professional"])

def get_all_templates():
    """Get all available templates."""
    return [
        {
            "id": template["id"],
            "name": template["name"],
            "description": template["description"],
            "preview_url": template["preview_url"]
        }
        for template in TEMPLATES.values()
    ]