import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ScrollToTop } from './components/ScrollToTop';
import { MobileNavDrawer } from './components/MobileNavDrawer';
import { PageTransition } from './components/PageTransition';
import { Home } from './pages/Home';
import { OurMission } from './pages/OurMission';
import { AboutUs } from './pages/AboutUs';
import { HowItWorks } from './pages/HowItWorks';
import { PartnerWithUs } from './pages/PartnerWithUs';
import { PrivacyAndSafety } from './pages/PrivacyAndSafety';
import { TrustAndRecognition } from './pages/TrustAndRecognition';
import { TermsOfService } from './pages/TermsOfService';
import { NotFound } from './pages/NotFound';

export const App: React.FC = () => {
  return (
    <Router>
      <AppProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:rounded-full focus:bg-[#5C1A24] focus:text-[#F2EDE9] focus:px-5 focus:py-2.5 focus:font-heading focus:font-semibold focus:text-sm focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#FFB2B8]"
        >
          Skip to main content
        </a>
        <ScrollToTop />
        <MobileNavDrawer />
        <ErrorBoundary>
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/our-mission" element={<OurMission />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/about-us" element={<Navigate to="/about" replace />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/partner-with-us" element={<PartnerWithUs />} />
              <Route path="/privacy-and-safety" element={<PrivacyAndSafety />} />
              <Route path="/trust-and-recognition" element={<TrustAndRecognition />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </ErrorBoundary>
      </AppProvider>
    </Router>
  );
};

export default App;
