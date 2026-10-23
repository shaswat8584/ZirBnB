function Footer() {
  return (
    <footer>
      <div className="f-info">
        <div className="f-info-socials">
          <a href="https://www.facebook.com/">
            <i className="fa-brands fa-square-facebook"></i>
          </a>

          <a href="https://www.instagram.com/">
            <i className="fa-brands fa-square-instagram"></i>
          </a>

          <a href="https://www.linkedin.com/">
            <i className="fa-brands fa-linkedin"></i>
          </a>
        </div>

        <div className="f-info-brand">&copy; 2026 AirBnB Private Limited</div>

        <div className="f-info-links">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
