export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-text">
          © {new Date().getFullYear()} Leandro Carlino
        </p>
        <div className="footer-links">
          <a href="mailto:leandro.ca.98@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/leandro-carlino/?utm_source=portfolio&utm_medium=website&utm_campaign=footer" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/LeandroCarlino?utm_source=portfolio&utm_medium=website&utm_campaign=footer" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
