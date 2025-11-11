import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Typography, 
  Box, 
  Paper, 
  Button, 
  Grid, 
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stepper,
  Step,
  StepLabel,
  Divider,
  Alert
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DownloadIcon from '@mui/icons-material/Download';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import Header from '../components/Header';
import { generatePDF, generateDOCX } from '../services/documentGenerator';

const OptimizedResumePage = ({ optimizedResume, selectedTemplate }) => {
  const navigate = useNavigate();
  const [downloadError, setDownloadError] = useState('');
  
  if (!optimizedResume) {
    return (
      <>
        <Header />
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="h5">No optimized resume available</Typography>
          <Button
            variant="contained"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/')}
            sx={{ mt: 2 }}
          >
            Start Over
          </Button>
        </Box>
      </>
    );
  }

  const handleDownloadPDF = async () => {
    try {
      setDownloadError('');
      await generatePDF(optimizedResume.modified_resume, 'optimized_resume.pdf');
    } catch (err) {
      setDownloadError('Error generating PDF: ' + err.message);
    }
  };

  const handleDownloadDOCX = async () => {
    try {
      setDownloadError('');
      await generateDOCX(optimizedResume.modified_resume, 'optimized_resume.docx');
    } catch (err) {
      setDownloadError('Error generating DOCX: ' + err.message);
    }
  };

  const handleStartOver = () => {
    navigate('/');
  };

  return (
    <>
      <Header />
      <Box sx={{ mt: 4, mb: 8 }}>
        {/* Stepper */}
        <Stepper activeStep={3} alternativeLabel sx={{ mb: 4 }}>
          <Step completed>
            <StepLabel>Upload Resume</StepLabel>
          </Step>
          <Step completed>
            <StepLabel>Enter Job Description</StepLabel>
          </Step>
          <Step completed>
            <StepLabel>View Analysis</StepLabel>
          </Step>
          <Step completed>
            <StepLabel>Optimize Resume</StepLabel>
          </Step>
        </Stepper>
        
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Your Optimized Resume
        </Typography>
        <Typography variant="subtitle1" align="center" color="textSecondary" paragraph>
          Your resume has been optimized for ATS compatibility. Review and download it below.
        </Typography>
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Improvements Made
              </Typography>
              <List dense>
                {optimizedResume.improvements?.map((improvement, index) => (
                  <ListItem key={index}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircleIcon color="success" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary={improvement} />
                  </ListItem>
                ))}
                {(!optimizedResume.improvements || optimizedResume.improvements.length === 0) && (
                  <Typography variant="body2" color="text.secondary">
                    No specific improvements listed
                  </Typography>
                )}
              </List>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="subtitle1" gutterBottom>
                Template Used
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {optimizedResume.template_used || 'Standard Template'}
              </Typography>
              
              <Box sx={{ mt: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Download Options
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<DownloadIcon />}
                  onClick={handleDownloadPDF}
                  fullWidth
                  sx={{ mb: 2 }}
                >
                  Download as PDF
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={handleDownloadDOCX}
                  fullWidth
                >
                  Download as DOCX
                </Button>
                
                {downloadError && (
                  <Alert severity="error" sx={{ mt: 2 }}>
                    {downloadError}
                  </Alert>
                )}
              </Box>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={8}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Resume Preview
              </Typography>
              <Paper 
                elevation={1} 
                sx={{ 
                  p: 3, 
                  maxHeight: '600px', 
                  overflow: 'auto',
                  backgroundColor: '#f9f9f9',
                  fontFamily: 'monospace',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word'
                }}
              >
                {optimizedResume.modified_resume}
              </Paper>
            </Paper>
          </Grid>
        </Grid>
        
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Button
            variant="outlined"
            startIcon={<RestartAltIcon />}
            onClick={handleStartOver}
            size="large"
          >
            Start Over with a New Resume
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default OptimizedResumePage;