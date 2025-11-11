import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';

const Header = () => {
  return (
    <AppBar position="static" color="primary" elevation={0} sx={{ borderRadius: 1 }}>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <DescriptionIcon sx={{ mr: 1 }} />
          <Typography variant="h6" component="div">
            AI Resume Analyzer
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;