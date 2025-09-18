import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Layout/Navbar';
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import FarmerDashboard from './pages/Farmer/Dashboard';
import QualityCheckerDashboard from './pages/QualityChecker/Dashboard';
import BuyerDashboard from './pages/Buyer/Dashboard';
import CropMarketplace from './pages/Marketplace/CropMarketplace';
import DiseaseIdentification from './pages/Disease/DiseaseIdentification';
import ProtectedRoute from './components/ProtectedRoute';

// Create Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#4CAF50', // Green for agriculture theme
    },
    secondary: {
      main: '#FF9800', // Orange for accent
    },
  },
  typography: {
    fontFamily: [
      'Roboto',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Arial',
      'sans-serif',
    ].join(','),
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LanguageProvider>
        <AuthProvider>
          <Router>
            <div className="App">
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/marketplace" element={<CropMarketplace />} />
                <Route path="/disease-identification" element={<DiseaseIdentification />} />
                
                {/* Protected Routes */}
                <Route
                  path="/farmer/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['farmer']}>
                      <FarmerDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/quality-checker/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['quality_checker']}>
                      <QualityCheckerDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/buyer/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['buyer']}>
                      <BuyerDashboard />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </div>
          </Router>
          <ToastContainer />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;