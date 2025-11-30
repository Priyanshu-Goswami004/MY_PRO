import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingDashboard from './pages/LandingDashboard';
import Simulation from './pages/Simulation';  // Capital S
import Analysis from './pages/Analysis';      // Capital A

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingDashboard />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/analysis" element={<Analysis />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;