function Footer() {
  return (
    <footer className="bg-white border-top text-center text-muted py-3 mt-auto shadow-sm">
      <div className="container">
        <small>
          &copy; {new Date().getFullYear()} <strong>DocManager</strong>. Tous droits réservés.
        </small>
      </div>
    </footer>
  );
}

export default Footer;
