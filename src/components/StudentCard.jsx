function getStanding(cgpa) {
  if (cgpa >= 9.0) return { label: 'Distinction', tone: 'standing-high' };
  if (cgpa >= 8.0) return { label: 'First Class', tone: 'standing-good' };
  return { label: 'Good Standing', tone: 'standing-mid' };
}

function StudentCard({
  name,
  rollNumber,
  department,
  section,
  semester,
  cgpa,
  photo,
  rank,
}) {
  const standing = getStanding(cgpa);
  const meterWidth = `${Math.min(100, Math.max(0, (cgpa / 10) * 100))}%`;

  return (
    <article className="student-card">
      <div className="card-header-strip">
        <span className="dept-tag">{department}</span>
        {rank !== null ? (
          <span className="rank-tag">Rank #{rank}</span>
        ) : (
          <span className="sem-tag">Sem {semester}</span>
        )}
      </div>

      <div className="card-profile">
        <img
          src={photo}
          alt={`Portrait avatar for ${name}`}
          className="student-photo"
          width="84"
          height="84"
        />
        <div className="student-identity">
          <h3 className="student-name">{name}</h3>
          <p className="student-roll">Roll No. {rollNumber}</p>
          <span className={`standing-badge ${standing.tone}`}>
            {standing.label}
          </span>
        </div>
      </div>

      <dl className="student-details">
        <div className="detail-row">
          <dt>Department</dt>
          <dd>{department}</dd>
        </div>
        <div className="detail-row">
          <dt>Section</dt>
          <dd>{section}</dd>
        </div>
        <div className="detail-row">
          <dt>Semester</dt>
          <dd>Semester {semester}</dd>
        </div>
      </dl>

      <div className="cgpa-block">
        <div className="cgpa-header">
          <span className="cgpa-label">Cumulative GPA</span>
          <span className="cgpa-value">
            {cgpa.toFixed(2)} <small>/ 10.00</small>
          </span>
        </div>
        <div className="cgpa-track" aria-hidden="true">
          <div className="cgpa-fill" style={{ width: meterWidth }} />
        </div>
      </div>
    </article>
  );
}

export default StudentCard;
