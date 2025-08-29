import "../../css/footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <nav className="links" aria-label="Liens du pied de page">
          <a href="/legal">Mentions légales</a>
          <a href="/privacy">Confidentialité</a>
          <a href="/apps">Apps</a>
        </nav>
        <span className="copy">© {new Date().getFullYear()} DNA</span>
      </div>
    </footer>
  );
}
