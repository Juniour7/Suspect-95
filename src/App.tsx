import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import EmailPopup from './components/EmailPopup';
import Accueil from './pages/Accueil';
import Projets from './pages/Projets';
import Tours from './pages/Tours';
import Merch from './pages/Merch';
import Bookings from './pages/Bookings';

function App() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasVisited = localStorage.getItem('suspect95-visited');
    if (!hasVisited) {
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
    localStorage.setItem('suspect95-visited', 'true');
  };

  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/projets" element={<Projets />} />
            <Route path="/tours" element={<Tours />} />
            <Route path="/merch" element={<Merch />} />
            <Route path="/bookings" element={<Bookings />} />
          </Routes>
        </main>
        <Footer />
        <ScrollToTop />
        {showPopup && <EmailPopup onClose={handleClosePopup} />}
      </div>
    </Router>
  );
}

export default App;