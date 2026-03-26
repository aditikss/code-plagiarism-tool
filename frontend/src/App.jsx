import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { ShieldCheck, Upload as UploadIcon, BarChart2, GitCompare, LayoutDashboard } from 'lucide-react';

import Upload from './pages/Upload';
import Results from './pages/Results';
import Compare from './pages/Compare';
import Visualization from './pages/Visualization';

function App() {
  return (
    <Router>
      <div className="app-layout">
        {/* Navigation Bar */}
        <nav className="navbar">
          <NavLink to="/" className="navbar-brand">
            <div className="icon-container">
              <ShieldCheck size={20} />
            </div>
            CodePlagiat
          </NavLink>
          
          <div className="nav-links">
            <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"} end>
              <UploadIcon size={18} /> Upload Files
            </NavLink>
            <NavLink to="/results" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
              <LayoutDashboard size={18} /> Results
            </NavLink>
            <NavLink to="/compare" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
              <GitCompare size={18} /> Compare
            </NavLink>
            <NavLink to="/visualization" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
              <BarChart2 size={18} /> Heatmap
            </NavLink>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Upload />} />
            <Route path="/results" element={<Results />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/visualization" element={<Visualization />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
