import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Reels from './pages/Reels';
import Contact from './pages/Contact';

function App() {
  return (
    <ThemeProvider>
      <Router>
        {/* Scroll to top on route change */}
        <ScrollToTop />

        <div className="flex flex-col min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white transition-colors duration-300 antialiased selection:bg-red-600 selection:text-white">
          <Navbar />
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/reels" element={<Reels />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>

          <Footer />

          {/* Floating Actions: WhatsApp & Back to Top */}
          <FloatingActions />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
