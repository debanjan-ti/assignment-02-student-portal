function Footer({
  university,
  location,
  website,
  websiteLabel,
  email,
  phone,
  logoUrl,
  session,
  note,
  totalRecords,
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="inst-footer">
      <div className="container footer-inner">
        <div className="footer-brand-block">
          <div className="footer-logo-plate">
            <img
              src={logoUrl}
              alt={`${university} Official Logo`}
              className="footer-logo-img"
            />
          </div>
          <p className="footer-sub">{location}</p>
          <p className="footer-contact">
            <a href={website} target="_blank" rel="noreferrer">{websiteLabel}</a>
            {' · '}
            <a href={`mailto:${email}`}>{email}</a>
            {' · '}
            <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
          </p>
        </div>

        <div className="footer-right">
          <p>
            {session} &middot; Active Records: <strong>{totalRecords}</strong>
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
