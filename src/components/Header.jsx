function Header({
  university,
  location,
  website,
  websiteLabel,
  email,
  phone,
  logoUrl,
  title,
  subtitle,
  session,
  stats,
}) {
  return (
    <header className="inst-header">
      <div className="inst-topbar">
        <div className="container inst-topbar-inner">
          <span>{location}</span>
          <div className="topbar-links">
            <a href={`mailto:${email}`}>{email}</a>
            <span aria-hidden="true">&middot;</span>
            <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
            <span aria-hidden="true">&middot;</span>
            <span>{session}</span>
          </div>
        </div>
      </div>

      <div className="inst-masthead">
        <div className="container masthead-inner">
          <div className="masthead-brand-col">
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              className="tiu-logo-link"
              aria-label={`Visit ${university} official website`}
            >
              <img
                src={logoUrl}
                alt={`${university} Official Logo`}
                className="tiu-logo-img"
              />
            </a>
            <div className="masthead-title-row">
              <h1 className="inst-title">{title}</h1>
              <p className="inst-subtitle">
                {subtitle} &middot;{' '}
                <a
                  href={website}
                  target="_blank"
                  rel="noreferrer"
                  className="inst-site-link"
                >
                  {websiteLabel}
                </a>
              </p>
            </div>
          </div>

          <div className="stats-strip" role="region" aria-label="Portal summary">
            <div className="stat-box">
              <span className="stat-value">{stats.totalStudents}</span>
              <span className="stat-label">Students</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{stats.departmentCount}</span>
              <span className="stat-label">Departments</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{stats.averageCgpa}</span>
              <span className="stat-label">Avg. CGPA</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{stats.highestCgpa}</span>
              <span className="stat-label">Highest CGPA</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
