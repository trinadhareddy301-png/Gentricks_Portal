import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import { ThemeProvider } from './contexts/ThemeContext';
import Home from './pages/Home';

import Mechanical from './pages/mechanical/Mechanical';
import FEAServices from './pages/FEAServices';
import ProductDesign from './pages/mechanical/ProductDesign';
import ValueEngineering from './pages/mechanical/ValueEngineering';
import StaticAnalysis from './pages/fea/StaticAnalysis';
import ThermalAnalysis from './pages/fea/ThermalAnalysis';
import ReverseEngineering from './pages/mechanical/ReverseEngineering';
import { ScanToCAD } from './pages/GenericPages';
import Contact from './pages/Contact';
import PortfolioPage from './pages/PortfolioPage';
import { Toaster } from 'react-hot-toast';
import AiProjects from './pages/AiProjects';
import ScrollToTop from './components/ScrollToTop';

const App = () => {
  return (
    <ThemeProvider>
      <Layout>
        <ScrollToTop />
        <Toaster position="top-center" toastOptions={{ style: { background: '#333', color: '#fff' } }} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mechanical" element={<Mechanical />} />
          <Route path="/mechanical/product-design" element={<ProductDesign />} />
          <Route path="/value-engineering" element={<ValueEngineering />} />
          <Route path="/fea-services" element={<FEAServices />} />
          <Route path="/fea-services/static-analysis" element={<StaticAnalysis />} />
          <Route path="/fea-services/thermal-analysis" element={<ThermalAnalysis />} />

          <Route path="/scan-to-cad" element={<ScanToCAD />} />
          <Route path="/reverse-engineering" element={<ReverseEngineering />} />
          <Route path="/ai-projects" element={<AiProjects />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </ThemeProvider>
  );
};

export default App;
