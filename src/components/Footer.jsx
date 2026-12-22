function Footer({ university, location, session, note, totalRecords }) {
  const year = new Date().getFullYear();

  return (
    <footer className="inst-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">{university}</p>
          <p className="footer-sub">
            {location} &middot; {session}
          </p>
        </div>

        <div className="footer-right">
          <p>
            Active Records: <strong>{totalRecords}</strong>
          </p>
          <p className="footer-note">
            &copy; {year} {university}. {note}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
