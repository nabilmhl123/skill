import React from 'react';
import { Link } from 'react-router-dom';
import LegalModals from '../shared/LegalModals';
import Icons from '../shared/Icons';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const openModal = (modalId) => (e) => {
    e.preventDefault();
    if (window.openLegalModal) {
      window.openLegalModal(modalId);
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-brand">
            <img
              src="/logo-skillijob.png"
              alt="Skillijob"
              width="100"
              height="100"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentNode.innerHTML = '<div class="footer-logo-text">Skillijob</div>';
              }}
            />
            <p>La plateforme qui connecte les talents avec les opportunités.</p>
          </div>

          {/* Navigation Section */}
          <nav className="footer-nav">
            <h4>Navigation</h4>
            <Link to="/">Accueil</Link>
            <Link to="/candidats">Candidats</Link>
            <Link to="/entreprises">Entreprises</Link>
          </nav>

          {/* Contact Section */}
          <div className="footer-contact">
            <h4>Contact</h4>
            <a href="tel:+33970196702" className="footer-link">
              <Icons.Phone size={16} style={{ marginRight: '8px' }} /> 09 70 19 67 02
            </a>
            <a href="mailto:contact@skillijob.fr" className="footer-link">
              <Icons.Mail size={16} style={{ marginRight: '8px' }} /> contact@skillijob.fr
            </a>
            <p><Icons.MapPin size={16} style={{ marginRight: '8px', display: 'inline-block', verticalAlign: 'middle' }} /> 60 rue François 1er, 75008 Paris</p>
          </div>

          {/* Social Media Section */}
          <div className="footer-socials">
            <h4>Suivez-nous</h4>
            <div className="social-links">
              <a
                href="https://www.instagram.com/skillijob/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Instagram"
              >
                <Icons.Instagram size={20} className="social-icon instagram" />
              </a>

              <a
                href="https://www.tiktok.com/@skillijob"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="TikTok"
              >
                <Icons.TikTok size={20} className="social-icon tiktok" />
              </a>

              <a
                href="https://www.linkedin.com/company/skillijob/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <Icons.LinkedIn size={20} className="social-icon linkedin" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <span>© {currentYear} Skillijob. Tous droits réservés.</span>
          <div className="footer-legal">
            <a href="#" onClick={openModal('mentions')}>Mentions légales</a>
            <span>•</span>
            <a href="#" onClick={openModal('confidentialite')}>Politique de confidentialité</a>
            <span>•</span>
            <a href="#" onClick={openModal('cookies')}>Cookies</a>
            <span>•</span>
            <a href="#" onClick={openModal('cgv')}>CGV</a>
          </div>
        </div>
      </div>

      {/* Modales légales */}
      <LegalModals />
    </footer>
  );
};

export default Footer;
