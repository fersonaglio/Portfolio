const Footer = () => (
  <footer className="site-footer">
    <div className="content-shell footer-inner">
      <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark" aria-hidden="true">FS</span><span>Fernando Sonaglio</span></a>
      <p>Backend software &amp; internal tools · Chapecó, Brazil</p>
      <span>© {new Date().getFullYear()} Fernando Sonaglio</span>
    </div>
  </footer>
);

export default Footer;
