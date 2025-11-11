import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Typography, 
  Box, 
  Paper, 
  Button, 
  Alert,
  CircularProgress
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Header from '../components/Header';

const UploadResumePage = ({ resumeFile, setResumeFile }) => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Handle file input change
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    validateAndSetFile(file);
  };

  // Handle drag and drop
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  // Validate file type and size
  const validateAndSetFile = (file) => {
    setError('');
    
    // Check if file exists
    if (!file) {
      setError('Please select a file');
      return;
    }
    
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
    
    // Set the file
    setResumeFile(file);
  };

  // Handle form submission
  const handleSubmit = () => {
    if (!resumeFile) {
      setError('Please upload your resume');
      return;
    }
    
    setLoading(true);
    
    // Simulate loading for better UX
    setTimeout(() => {
      setLoading(false);
      navigate('/job-description');
    }, 1000);
  };

  return (
    <>
      <Header />
      <Box sx={{ mt: 4, mb: 8 }}>
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Upload Your Resume
        </Typography>
        <Typography variant="subtitle1" align="center" color="textSecondary" paragraph>
          Upload your resume to analyze its ATS compatibility and get suggestions for improvement.
        </Typography>
        
        <Paper 
          elevation={3} 
          sx={{ 
            p: 4, 
            mt: 4, 
            maxWidth: 600, 
            mx: 'auto',
            textAlign: 'center',
            backgroundColor: dragActive ? 'rgba(25, 118, 210, 0.04)' : 'white',
            border: dragActive ? '2px dashed #1976d2' : '2px dashed #ccc',
            transition: 'all 0.3s ease'
          }}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="resume-upload"
            style={{ display: 'none' }}
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.txt"
          />
          
          {resumeFile ? (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Selected File:
              </Typography>
              <Paper 
                elevation={1} 
                sx={{ 
                  p: 2, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  backgroundColor: '#f5f5f5'
                }}
              >
                <Typography>{resumeFile.name}</Typography>
                <Button 
                  variant="outlined" 
                  size="small" 
                  onClick={() => setResumeFile(null)}
                >
                  Change
                </Button>
              </Paper>
            </Box>
          ) : (
            <Box sx={{ py: 5 }}>
              <CloudUploadIcon sx={{ fontSize: 60, color: '#1976d2', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Drag & Drop your resume here
              </Typography>
              <Typography variant="body2" color="textSecondary" paragraph>
                or
              </Typography>
              <Button 
                variant="contained" 
                component="label" 
                htmlFor="resume-upload"
              >
                Browse Files
              </Button>
              <Typography variant="caption" display="block" sx={{ mt: 2 }}>
                Supported formats: PDF, DOC, DOCX, TXT
              </Typography>
            </Box>
          )}
          
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
          
          <Button
            variant="contained"
            size="large"
            endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <ArrowForwardIcon />}
            onClick={handleSubmit}
            disabled={!resumeFile || loading}
            sx={{ mt: 3, px: 4 }}
            fullWidth
          >
            {loading ? 'Processing...' : 'Continue'}
          </Button>
        </Paper>
      </Box>
    </>
  );
};

export default UploadResumePage;