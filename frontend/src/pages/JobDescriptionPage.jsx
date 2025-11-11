import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Typography, 
  Box, 
  Paper, 
  Button, 
  TextField, 
  Alert,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  Divider
} from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import AnalyzeIcon from '@mui/icons-material/Analytics';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Header from '../components/Header';
import { analyzeResume } from '../services/api';

const JobDescriptionPage = ({ resumeFile, jobDescription, setJobDescription, setAnalysisResult }) => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [jobDescriptionFile, setJobDescriptionFile] = useState(null);

  // Handle job description text change
  const handleJobDescriptionChange = (event) => {
    setJobDescription(event.target.value);
  };

  // Handle job description file upload
  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    
    if (!file) return;
    
    // Check file type
    const fileType = file.type;
    const validTypes = [
      'application/pdf', 
      'application/msword', 
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];
    
    if (!validTypes.includes(fileType)) {
      setError('Please upload a PDF, DOC, DOCX, or TXT file');
      return;
    }
    
    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size should be less than 5MB');
      return;
    }
    
    setJobDescriptionFile(file);
    
    // Read file content
    try {
      const text = await readFileContent(file);
      setJobDescription(text);
    } catch (err) {
      setError('Error reading file: ' + err.message);
    }
  };

  // Read file content as text
  const readFileContent = (file) => {
    return new Promise((resolve, reject) => {
      if (file.type === 'text/plain') {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(new Error('Failed to read file'));
        reader.readAsText(file);
      } else {
        // For non-text files, we'll rely on the backend to extract text
        // Just resolve with a placeholder for now
        resolve("File uploaded. Content will be processed.");
      }
    });
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!jobDescription.trim()) {
      setError('Please enter a job description');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      // Call API to analyze resume
      const result = await analyzeResume(resumeFile, jobDescription);
      setAnalysisResult(result);
      navigate('/analysis-result');
    } catch (err) {
      setError('Error analyzing resume: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <Box sx={{ mt: 4, mb: 8 }}>
        {/* Stepper */}
        <Stepper activeStep={1} alternativeLabel sx={{ mb: 4 }}>
          <Step completed>
            <StepLabel>Upload Resume</StepLabel>
          </Step>
          <Step active>
            <StepLabel>Enter Job Description</StepLabel>
          </Step>
          <Step>
            <StepLabel>View Analysis</StepLabel>
          </Step>
          <Step>
            <StepLabel>Optimize Resume</StepLabel>
          </Step>
        </Stepper>
        
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Enter Job Description
        </Typography>
        <Typography variant="subtitle1" align="center" color="textSecondary" paragraph>
          Paste the job description or upload a file to analyze your resume against it.
        </Typography>
        
        <Paper elevation={3} sx={{ p: 4, mt: 4, maxWidth: 800, mx: 'auto' }}>
          <TextField
            label="Job Description"
            multiline
            rows={10}
            fullWidth
            variant="outlined"
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={handleJobDescriptionChange}
            sx={{ mb: 3 }}
          />
          
          <Divider sx={{ my: 2 }}>
            <Typography variant="body2" color="textSecondary">OR</Typography>
          </Divider>
          
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <input
              type="file"
              id="jd-upload"
              style={{ display: 'none' }}
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.txt"
            />
            <Button
              variant="outlined"
              component="label"
              htmlFor="jd-upload"
              startIcon={<UploadFileIcon />}
            >
              Upload Job Description
            </Button>
          </Box>
          
          {jobDescriptionFile && (
            <Alert severity="info" sx={{ mb: 3 }}>
              Uploaded: {jobDescriptionFile.name}
            </Alert>
          )}
          
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate('/')}
            >
              Back
            </Button>
            
            <Button
              variant="contained"
              endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AnalyzeIcon />}
              onClick={handleSubmit}
              disabled={!jobDescription.trim() || loading}
            >
              {loading ? 'Analyzing...' : 'Analyze Resume'}
            </Button>
          </Box>
        </Paper>
      </Box>
    </>
  );
};

export default JobDescriptionPage;