function Header({ university, location, title, subtitle, session, stats }) {
  return (
    <header className="inst-header">
      <div className="inst-topbar">
        <div className="container inst-topbar-inner">
          <span>{university} &middot; {location}</span>
          <span>{session}</span>
        </div>
      </div>

      <div className="inst-masthead">
        <div className="container masthead-inner">
          <div className="masthead-brand">
            <div className="inst-crest" aria-hidden="true">
              <svg viewBox="0 0 48 48" width="44" height="44" fill="none">
                <path
                  d="M24 4L6 11v13c0 11.4 7.7 19.6 18 22 10.3-2.4 18-10.6 18-22V11L24 4Z"
                  fill="#12263f"
                  stroke="#b08a3e"
                  strokeWidth="2"
                />
                <path
                  d="M16 19h16M24 19v14M19 33h10"
                  stroke="#f4efe3"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <p className="inst-university">{university}</p>
              <h1 className="inst-title">{title}</h1>
              <p className="inst-subtitle">{subtitle}</p>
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
