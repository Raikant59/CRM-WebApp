import React from 'react';

const Footer: React.FC = () => (
  <footer className="footer">
    <span>🚀 Simple CRM &copy; {new Date().getFullYear()} &mdash; Made with <span className="footer-heart">♥</span> for productivity</span>
  </footer>
);

export default Footer;
