import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ISOBadgeBanner from './components/ISOBadgeBanner';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <Router>
      <div className="relative w-full overflow-x-hidden max-w-[100vw]">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
        <ISOBadgeBanner />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;