import React, { useState } from 'react';
import { 
  Zap, 
  Battery, 
  Camera, 
  Video, 
  Moon, 
  Globe, 
  Share2, 
  Mail, 
  ChevronRight 
} from 'lucide-react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('Phone');

  const navLinks = ['Phone', 'Store', 'Support', 'Specs'];

  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo">EPHRAIM</div>
          <div className="navbar-links">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`navbar-link ${activeTab === link ? 'active' : ''}`}
                onClick={() => setActiveTab(link)}
              >
                {link}
              </a>
            ))}
          </div>
          <button className="btn-buy-nav" onClick={() => alert('Proceeding to Checkout...')}>
            Buy Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="phone" className="section hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span>TITANIUM.</span>
            <span>The New</span>
            <span>Standard.</span>
          </h1>
          <p className="hero-description">
            Forged from aerospace-grade titanium. Engineered for extreme performance. 
            Designed for those who demand nothing but the absolute best.
          </p>
          <div className="hero-actions">
            <button className="btn-buy" onClick={() => alert('Proceeding to Checkout...')}>
              Buy Now
            </button>
            <a href="#performance" className="btn-learn">
              Learn More <ChevronRight size={18} />
            </a>
          </div>
        </div>
        <div className="hero-image-container">
          <img 
            className="hero-image" 
            src="/phone_hero.png" 
            alt="Titanium Smartphone Showcase" 
          />
        </div>
      </section>

      {/* Performance Section */}
      <div id="performance" className="bg-soft-gray">
        <section className="section performance-section">
          <div className="section-label">Performance</div>
          <h2 className="section-headline">Brute force. Beautifully managed.</h2>

          <div className="performance-grid">
            {/* Core-X Chip Card */}
            <div className="card card-double card-dark">
              <div className="chip-badge">CORE-X CHIP</div>
              <h3>The most powerful chip ever in a phone.</h3>
              <p>
                Our new 2-nanometer architecture delivers 40% more speed with 30% less power 
                consumption. High-fidelity gaming is now a handheld reality.
              </p>
            </div>

            {/* 5G Card */}
            <div className="card card-light">
              <div className="card-icon">
                <Zap size={32} strokeWidth={1.5} />
              </div>
              <h3>Ultra-Fast 5G</h3>
              <p>
                Download terabytes in minutes. Zero latency for professional cloud workflows.
              </p>
            </div>

            {/* Battery Life Card */}
            <div className="card card-light">
              <div className="card-icon">
                <Battery size={32} strokeWidth={1.5} />
              </div>
              <h3>48-Hour Life</h3>
              <p>
                Engineered for endurance. A full charge lasts two full days of intensive use.
              </p>
            </div>

            {/* Storage Split Card */}
            <div className="card card-split">
              <div className="card-split-text">
                <h3>2TB Storage</h3>
                <p>
                  Enough space for every 8K video you'll ever film. No compromises.
                </p>
              </div>
              <img 
                className="card-split-image" 
                src="/microchip_board.png" 
                alt="Microchip circuit board close-up" 
              />
            </div>
          </div>
        </section>
      </div>

      {/* Optics Section */}
      <section id="specs" className="section optics-section">
        <div className="optics-image-wrapper">
          <img 
            className="optics-image" 
            src="/golden_mountain.png" 
            alt="Golden Mountain Peak" 
          />
          <div className="optics-badge">
            <div className="optics-badge-label">Lens Setup</div>
            <div className="optics-badge-value">108MP Pro-Optic</div>
          </div>
        </div>

        <div className="optics-details">
          <div className="section-label">Pro-Grade Optics</div>
          <h2 className="section-headline">Photography, redefined.</h2>
          <p className="optics-description">
            The new triple-lens system features a 108MP main sensor with a custom sapphire crystal 
            coating. Capture reality with the same depth and color accuracy as a cinema camera.
          </p>

          <div className="optics-specs-list">
            <div className="optics-spec-item">
              <div className="optics-spec-icon-box">
                <Camera size={20} strokeWidth={2} />
              </div>
              <span className="optics-spec-text">10x Optical Telephoto Zoom</span>
            </div>
            <div className="optics-spec-item">
              <div className="optics-spec-icon-box">
                <Video size={20} strokeWidth={2} />
              </div>
              <span className="optics-spec-text">8K ProRes 60fps Video</span>
            </div>
            <div className="optics-spec-item">
              <div className="optics-spec-icon-box">
                <Moon size={20} strokeWidth={2} />
              </div>
              <span className="optics-spec-text">AI-Driven Night Mode 2.0</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <div id="store" className="bg-dark">
        <section className="section sustainability-section">
          <div className="section-label">Sustainable Engineering</div>
          <h2 className="section-headline">Built for the future. And to protect it.</h2>

          <div className="sustainability-grid">
            <div className="sustainability-card">
              <h3 className="sustainability-card-title">100% Recycled</h3>
              <p className="sustainability-card-description">
                Every gram of titanium in our chassis is sourced from 100% recycled industrial scraps.
              </p>
            </div>
            <div className="sustainability-card">
              <h3 className="sustainability-card-title">Zero Waste</h3>
              <p className="sustainability-card-description">
                Our manufacturing facilities are 100% carbon-neutral and operate on renewable energy.
              </p>
            </div>
            <div className="sustainability-card">
              <h3 className="sustainability-card-title">Built to Last</h3>
              <p className="sustainability-card-description">
                Modular components designed for easy repair, extending the life of your device significantly.
              </p>
            </div>
          </div>

          <div className="commitment-card">
            <img 
              className="commitment-bg-image" 
              src="/sustainable_building.png" 
              alt="Futuristic sustainable headquarters" 
            />
            <div className="commitment-content">
              <h3 className="commitment-title">Our Commitment</h3>
              <button className="btn-commitment" onClick={() => alert('Opening Impact Report...')}>
                Read Impact Report
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* CTA Section */}
      <section id="support" className="section cta-section">
        <h2 className="cta-title">Upgrade to Titanium.</h2>
        <p className="cta-subtitle">
          Available now in Brushed Silver, Space Gray, and Midnight Cobalt. Starting at $999.
        </p>
        <div className="cta-actions">
          <button className="btn-cta-primary" onClick={() => alert('Proceeding to Checkout...')}>
            Buy Now
          </button>
          <button className="btn-cta-secondary" onClick={() => alert('Redirecting to Store Finder...')}>
            Find a Store
          </button>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-wrapper">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="footer-brand">Titanium</div>
              <p className="footer-tagline">
                Pushing the boundaries of what's possible in the palm of your hand.
              </p>
            </div>
            <div className="footer-col">
              <div className="footer-heading">Products</div>
              <div className="footer-links">
                <a href="#phone" className="footer-link">Titanium Phone</a>
                <a href="#" className="footer-link">Titanium Watch</a>
                <a href="#" className="footer-link">Titanium Buds</a>
                <a href="#" className="footer-link">Accessories</a>
              </div>
            </div>
            <div className="footer-col">
              <div className="footer-heading">Company</div>
              <div className="footer-links">
                <a href="#" className="footer-link">Sustainability</a>
                <a href="#" className="footer-link">Investors</a>
                <a href="#" className="footer-link">Press</a>
                <a href="#" className="footer-link">Contact</a>
              </div>
            </div>
            <div className="footer-col">
              <div className="footer-heading">Support</div>
              <div className="footer-links">
                <a href="#" className="footer-link">Privacy Policy</a>
                <a href="#" className="footer-link">Terms of Service</a>
                <a href="#" className="footer-link">Cookie Settings</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-copy">
              &copy; {new Date().getFullYear()} Titanium Engineering. All rights reserved.
            </div>
            <div className="footer-socials">
              <Globe className="footer-social-icon" size={18} />
              <Share2 className="footer-social-icon" size={18} />
              <Mail className="footer-social-icon" size={18} />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
