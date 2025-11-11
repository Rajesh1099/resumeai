import axios from 'axios';

const API_URL = 'http://localhost:8000';

// Analyze resume against job description
export const analyzeResume = async (resumeFile, jobDescription) => {
  try {
    const formData = new FormData();
    formData.append('resume', resumeFile);
    formData.append('job_description', jobDescription);

    const response = await axios.post(`${API_URL}/analyze`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error) {
    console.error('Error analyzing resume:', error);
    throw new Error(error.response?.data?.detail || 'Failed to analyze resume');
  }
};

// Get available resume templates
export const getTemplates = async () => {
  try {
    const response = await axios.get(`${API_URL}/templates`);
    return response.data.templates;
  } catch (error) {
    console.error('Error fetching templates:', error);
    throw new Error(error.response?.data?.detail || 'Failed to fetch templates');
  }
};

// Modify resume with selected template
export const modifyResume = async (resumeFile, jobDescription, templateId) => {
  try {
    const formData = new FormData();
    formData.append('resume', resumeFile);
    formData.append('job_description', jobDescription);
    if (templateId) {
      formData.append('template_id', templateId);
    }

    const response = await axios.post(`${API_URL}/modify`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error) {
    console.error('Error modifying resume:', error);
    
    // If we got a response but it's not in the expected format
    if (error.response && error.response.data) {
      // Try to extract useful information
      const data = error.response.data;
      if (typeof data === 'string' && data.length > 0) {
        // If the response is a string, use it as the modified resume
        return {
          modified_resume: data,
          improvements: ["Resume was modified but there was an error in processing."],
          template_used: templateId || "default"
        };
      }
    }
    
    throw new Error(error.response?.data?.detail || 'Failed to modify resume');
  }
};