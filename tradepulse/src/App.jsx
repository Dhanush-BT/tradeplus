import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import CommandCentre from './pages/CommandCentre';
import DigitalTwin from './pages/DigitalTwin';
import SurplusDetection from './pages/SurplusDetection';
import Home from './pages/Home';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/command-centre" element={<CommandCentre />} />
          <Route path="/digital-twin" element={<DigitalTwin />} />
          <Route path="/surplus-detection" element={<SurplusDetection />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
