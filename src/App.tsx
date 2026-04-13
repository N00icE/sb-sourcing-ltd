/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import CompanyProfile from './pages/CompanyProfile';
import WhyChooseUs from './pages/WhyChooseUs';
import MissionVisionValues from './pages/MissionVisionValues';
import ChairmanMessage from './pages/ChairmanMessage';
import BoardOfDirector from './pages/BoardOfDirector';
import KnitMens from './pages/KnitMens';
import KnitWomens from './pages/KnitWomens';
import KnitKids from './pages/KnitKids';
import WovenMens from './pages/WovenMens';
import WovenWomens from './pages/WovenWomens';
import WovenKids from './pages/WovenKids';
import SweaterMens from './pages/SweaterMens';
import SweaterWomens from './pages/SweaterWomens';
import SweaterKids from './pages/SweaterKids';
import Denim from './pages/Denim';
import OurServices from './pages/OurServices';
import ContactUs from './pages/ContactUs';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white font-sans">
      <TopBar />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/company-profile" element={<Layout><CompanyProfile /></Layout>} />
        <Route path="/why-choose-us" element={<Layout><WhyChooseUs /></Layout>} />
        <Route path="/mission-vision-values" element={<Layout><MissionVisionValues /></Layout>} />
        <Route path="/chairman-message" element={<Layout><ChairmanMessage /></Layout>} />
        <Route path="/board-of-director" element={<Layout><BoardOfDirector /></Layout>} />
        <Route path="/knit-mens" element={<Layout><KnitMens /></Layout>} />
        <Route path="/knit-womens" element={<Layout><KnitWomens /></Layout>} />
        <Route path="/knit-kids" element={<Layout><KnitKids /></Layout>} />
        <Route path="/woven-mens" element={<Layout><WovenMens /></Layout>} />
        <Route path="/woven-womens" element={<Layout><WovenWomens /></Layout>} />
        <Route path="/woven-kids" element={<Layout><WovenKids /></Layout>} />
        <Route path="/sweater-mens" element={<Layout><SweaterMens /></Layout>} />
        <Route path="/sweater-womens" element={<Layout><SweaterWomens /></Layout>} />
        <Route path="/sweater-kids" element={<Layout><SweaterKids /></Layout>} />
        <Route path="/denim" element={<Layout><Denim /></Layout>} />
        <Route path="/our-service" element={<Layout><OurServices /></Layout>} />
        <Route path="/contact-us" element={<Layout><ContactUs /></Layout>} />
      </Routes>
    </Router>
  );
}
