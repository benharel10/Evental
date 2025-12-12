import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import Contact from './pages/Contact';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Rental from './pages/Rental';
import Admin from './pages/Admin';
import PrivacyPolicy from './pages/PrivacyPolicy';
import AccessibilityStatement from './pages/AccessibilityStatement';
import TermsOfService from './pages/TermsOfService';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        {/* Placeholders for now */}
        <Route path="about" element={<About />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="contact" element={<Contact />} />
        <Route path="rental" element={<Rental />} />
        <Route path="admin" element={<Admin />} />

        {/* Legal Pages */}
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="accessibility-statement" element={<AccessibilityStatement />} />
        <Route path="terms-of-service" element={<TermsOfService />} />

        {/* Categories */}
        <Route path="festivals" element={<CategoryPage type="festivals" />} />
        <Route path="weddings" element={<CategoryPage type="weddings" />} />
        <Route path="venue-design" element={<CategoryPage type="venue-design" />} />
        <Route path="corporate" element={<CategoryPage type="corporate" />} />
      </Route>
    </Routes>
  );
}

export default App;
