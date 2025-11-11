import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';

// Import pages
import UploadResumePage from './pages/UploadResumePage';
import JobDescriptionPage from './pages/JobDescriptionPage';
import AnalysisResultPage from './pages/AnalysisResultPage';
import TemplateSelectionPage from './pages/TemplateSelectionPage';
import OptimizedResumePage from './pages/OptimizedResumePage';

// Create a theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  // State to store data between pages
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [optimizedResume, setOptimizedResume] = useState(null);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Container maxWidth="lg">
          <Box sx={{ my: 4 }}>
            <Routes>
              {/* Step 1: Upload Resume */}
              <Route 
                path="/" 
                element={
                  <UploadResumePage 
                    resumeFile={resumeFile}
                    setResumeFile={setResumeFile}
                  />
                } 
              />
              
              {/* Step 2: Enter Job Description */}
              <Route 
                path="/job-description" 
                element={
                  resumeFile ? (
                    <JobDescriptionPage 
                      resumeFile={resumeFile}
                      jobDescription={jobDescription}
                      setJobDescription={setJobDescription}
                      setAnalysisResult={setAnalysisResult}
                    />
                  ) : (
                    <Navigate to="/" replace />
                  )
                } 
              />
              
              {/* Step 3: View Analysis Results */}
              <Route 
                path="/analysis-result" 
                element={
                  analysisResult ? (
                    <AnalysisResultPage 
                      analysisResult={analysisResult}
                      resumeFile={resumeFile}
                      jobDescription={jobDescription}
                    />
                  ) : (
                    <Navigate to="/" replace />
                  )
                } 
              />
              
              {/* Step 4: Select Template (if user wants to improve resume) */}
              <Route 
                path="/select-template" 
                element={
                  analysisResult ? (
                    <TemplateSelectionPage 
                      analysisResult={analysisResult}
                      resumeFile={resumeFile}
                      jobDescription={jobDescription}
                      selectedTemplate={selectedTemplate}
                      setSelectedTemplate={setSelectedTemplate}
                      setOptimizedResume={setOptimizedResume}
                    />
                  ) : (
                    <Navigate to="/" replace />
                  )
                } 
              />
              
              {/* Step 5: View and Download Optimized Resume */}
              <Route 
                path="/optimized-resume" 
                element={
                  optimizedResume ? (
                    <OptimizedResumePage 
                      optimizedResume={optimizedResume}
                      selectedTemplate={selectedTemplate}
                    />
                  ) : (
                    <Navigate to="/" replace />
                  )
                } 
              />
            </Routes>
          </Box>
        </Container>
      </Router>
    </ThemeProvider>
  );
}

export default App;