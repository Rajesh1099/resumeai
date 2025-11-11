import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Typography, 
  Box, 
  Paper, 
  Button, 
  Grid, 
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BuildIcon from '@mui/icons-material/Build';
import Header from '../components/Header';

const AnalysisResultPage = ({ analysisResult, resumeFile, jobDescription }) => {
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);
  
  if (!analysisResult) {
    return (
      <>
        <Header />
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="h5">No analysis results available</Typography>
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

  const score = analysisResult.score || 0;
  const scoreColor = score >= 80 ? 'success.main' : score >= 60 ? 'warning.main' : 'error.main';
  const scoreText = score >= 80 
    ? 'Excellent! Your resume is highly ATS-compatible.' 
    : score >= 60 
    ? 'Good, but your resume could use some improvements.' 
    : 'Your resume needs significant improvements for ATS compatibility.';

  const handleImproveResume = () => {
    if (score >= 80) {
      setOpenDialog(true);
    } else {
      navigate('/select-template');
    }
  };

  return (
    <>
      <Header />
      <Box sx={{ mt: 4, mb: 8 }}>
        {/* Stepper */}
        <Stepper activeStep={2} alternativeLabel sx={{ mb: 4 }}>
          <Step completed>
            <StepLabel>Upload Resume</StepLabel>
          </Step>
          <Step completed>
            <StepLabel>Enter Job Description</StepLabel>
          </Step>
          <Step active>
            <StepLabel>View Analysis</StepLabel>
          </Step>
          <Step>
            <StepLabel>Optimize Resume</StepLabel>
          </Step>
        </Stepper>
        
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Resume Analysis Results
        </Typography>
        <Typography variant="subtitle1" align="center" color="textSecondary" paragraph>
          See how well your resume matches the job description and get suggestions for improvement.
        </Typography>
        
        <Grid container spacing={4}>
          {/* Score Card */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 3, textAlign: 'center', height: '100%' }}>
              <Typography variant="h6" gutterBottom>
                ATS Compatibility Score
              </Typography>
              <Box
                sx={{
                  position: 'relative',
                  display: 'inline-flex',
                  my: 2,
                }}
              >
                <CircularProgress
                  variant="determinate"
                  value={score}
                  size={120}
                  thickness={5}
                  sx={{ color: scoreColor }}
                />
                <Box
                  sx={{
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                    position: 'absolute',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography variant="h4" component="div" color={scoreColor}>
                    {score}%
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body1" color="textSecondary" paragraph>
                {scoreText}
              </Typography>
              
              <Button
                variant="contained"
                color={score >= 80 ? "success" : "primary"}
                startIcon={<BuildIcon />}
                onClick={handleImproveResume}
                sx={{ mt: 2 }}
              >
                {score >= 80 ? "Your Resume is ATS-Ready" : "Improve My Resume"}
              </Button>
            </Paper>
          </Grid>
          
          {/* Keywords Analysis */}
          <Grid item xs={12} md={8}>
            <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom>
                Keywords Analysis
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" color="primary">
                    Matching Keywords
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, my: 1 }}>
                    {analysisResult.matching_keywords?.map((keyword, index) => (
                      <Chip
                        key={index}
                        label={keyword}
                        color="success"
                        size="small"
                        icon={<CheckCircleIcon />}
                      />
                    ))}
                    {(!analysisResult.matching_keywords || analysisResult.matching_keywords.length === 0) && (
                      <Typography variant="body2" color="text.secondary">
                        No matching keywords found
                      </Typography>
                    )}
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle1" color="error">
                    Missing Keywords
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, my: 1 }}>
                    {analysisResult.missing_keywords?.map((keyword, index) => (
                      <Chip
                        key={index}
                        label={keyword}
                        color="error"
                        size="small"
                        icon={<ErrorIcon />}
                      />
                    ))}
                    {(!analysisResult.missing_keywords || analysisResult.missing_keywords.length === 0) && (
                      <Typography variant="body2" color="text.secondary">
                        No missing keywords detected
                      </Typography>
                    )}
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
          
          {/* Suggestions */}
          <Grid item xs={12}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Suggestions for Improvement
              </Typography>
              <List dense>
                {analysisResult.suggestions?.map((suggestion, index) => (
                  <ListItem key={index}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <BuildIcon color="primary" fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary={suggestion} />
                  </ListItem>
                ))}
                {(!analysisResult.suggestions || analysisResult.suggestions.length === 0) && (
                  <Typography variant="body2" color="text.secondary">
                    No specific suggestions available
                  </Typography>
                )}
              </List>
            </Paper>
          </Grid>
          
          {/* Formatting Assessment */}
          <Grid item xs={12}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Formatting Assessment
              </Typography>
              <Typography variant="body1" paragraph>
                {analysisResult.formatting_assessment || 'No formatting assessment available'}
              </Typography>
              
              <Divider sx={{ my: 2 }} />
              
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="h6" color="primary" gutterBottom>
                        Strengths
                      </Typography>
                      <List dense>
                        {analysisResult.strengths?.map((strength, index) => (
                          <ListItem key={index}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <CheckCircleIcon color="success" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary={strength} />
                          </ListItem>
                        ))}
                        {(!analysisResult.strengths || analysisResult.strengths.length === 0) && (
                          <Typography variant="body2" color="text.secondary">
                            No specific strengths identified
                          </Typography>
                        )}
                      </List>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="h6" color="error" gutterBottom>
                        Weaknesses
                      </Typography>
                      <List dense>
                        {analysisResult.weaknesses?.map((weakness, index) => (
                          <ListItem key={index}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <ErrorIcon color="error" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary={weakness} />
                          </ListItem>
                        ))}
                        {(!analysisResult.weaknesses || analysisResult.weaknesses.length === 0) && (
                          <Typography variant="body2" color="text.secondary">
                            No specific weaknesses identified
                          </Typography>
                        )}
                      </List>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                <Button
                  variant="outlined"
                  startIcon={<ArrowBackIcon />}
                  onClick={() => navigate('/job-description')}
                >
                  Back
                </Button>
                
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  onClick={handleImproveResume}
                  color={score >= 80 ? "success" : "primary"}
                >
                  {score >= 80 ? "View ATS-Ready Resume" : "Improve My Resume"}
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
        
        {/* Dialog for high-scoring resumes */}
        <Dialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
        >
          <DialogTitle>Your Resume is Already ATS-Friendly</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Congratulations! Your resume scored {score}%, which means it's already highly compatible with ATS systems.
              Do you still want to optimize it further with one of our professional templates?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button onClick={() => navigate('/select-template')} variant="contained">
              Yes, Optimize Further
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </>
  );
};

export default AnalysisResultPage;