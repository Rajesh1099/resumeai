import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Typography, 
  Box, 
  Paper, 
  Button, 
  Grid, 
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
  Alert
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Header from '../components/Header';
import { getTemplates, modifyResume } from '../services/api';

const TemplateSelectionPage = ({ 
  analysisResult, 
  resumeFile, 
  jobDescription, 
  selectedTemplate, 
  setSelectedTemplate,
  setOptimizedResume
}) => {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fetchingTemplates, setFetchingTemplates] = useState(true);

  // Fetch templates on component mount
  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const templatesData = await getTemplates();
        setTemplates(templatesData);
      } catch (err) {
        setError('Error fetching templates: ' + (err.message || 'Unknown error'));
      } finally {
        setFetchingTemplates(false);
      }
    };

    fetchTemplates();
  }, []);

  // Handle template selection
  const handleSelectTemplate = (templateId) => {
    setSelectedTemplate(templateId);
  };

  // Handle optimize resume
  const handleOptimizeResume = async () => {
    if (!selectedTemplate) {
      setError('Please select a template');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await modifyResume(resumeFile, jobDescription, selectedTemplate);
      setOptimizedResume(result);
      navigate('/optimized-resume');
    } catch (err) {
      setError('Error optimizing resume: ' + (err.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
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
          <Step active>
            <StepLabel>Optimize Resume</StepLabel>
          </Step>
        </Stepper>
        
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Select a Template
        </Typography>
        <Typography variant="subtitle1" align="center" color="textSecondary" paragraph>
          Choose a professional template for your optimized resume.
        </Typography>
        
        {fetchingTemplates ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Grid container spacing={3} sx={{ mt: 2 }}>
              {templates.map((template) => (
                <Grid item xs={12} sm={6} md={4} key={template.id}>
                  <Card 
                    elevation={selectedTemplate === template.id ? 8 : 2}
                    sx={{ 
                      height: '100%', 
                      display: 'flex', 
                      flexDirection: 'column',
                      border: selectedTemplate === template.id ? '2px solid #1976d2' : 'none',
                      position: 'relative'
                    }}
                  >
                    {selectedTemplate === template.id && (
                      <Box 
                        sx={{ 
                          position: 'absolute', 
                          top: 10, 
                          right: 10, 
                          bgcolor: 'primary.main',
                          borderRadius: '50%',
                          p: 0.5,
                          zIndex: 1
                        }}
                      >
                        <CheckCircleIcon sx={{ color: 'white' }} />
                      </Box>
                    )}
                    <CardMedia
                      component="img"
                      height="300"
                      image={template.preview_url}
                      alt={template.name}
                      sx={{ objectFit: 'contain', p: 2 }}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x400?text=Template+Preview';
                      }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" component="div" gutterBottom>
                        {template.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {template.description}
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button 
                        size="small" 
                        color="primary"
                        variant={selectedTemplate === template.id ? "contained" : "outlined"}
                        onClick={() => handleSelectTemplate(template.id)}
                        fullWidth
                      >
                        {selectedTemplate === template.id ? "Selected" : "Select Template"}
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
            
            {error && (
              <Alert severity="error" sx={{ mt: 3 }}>
                {error}
              </Alert>
            )}
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate('/analysis-result')}
              >
                Back
              </Button>
              
              <Button
                variant="contained"
                onClick={handleOptimizeResume}
                disabled={!selectedTemplate || loading}
              >
                {loading ? (
                  <>
                    <CircularProgress size={20} sx={{ mr: 1 }} color="inherit" />
                    Optimizing...
                  </>
                ) : (
                  'Optimize My Resume'
                )}
              </Button>
            </Box>
          </>
        )}
      </Box>
    </>
  );
};

export default TemplateSelectionPage;