import StudentCard from './StudentCard.jsx';

const SORT_LABELS = {
  default: 'Default Registry Order',
  desc: 'CGPA: High to Low',
  asc: 'CGPA: Low to High',
};

function StudentList({ students, sortOrder, onSortChange, sectionNote }) {
  return (
    <section className="container directory-section" aria-label="Student records">
      <div className="toolbar">
        <div className="toolbar-info">
          <h2>Academic Directory</h2>
          <p aria-live="polite">
            {sectionNote} &mdash; Showing <strong>{students.length}</strong>{' '}
            records ({SORT_LABELS[sortOrder]})
          </p>
        </div>

        <div className="sort-controls">
          <span className="sort-label" id="sort-group-label">
            Sort by CGPA
          </span>
          <div
            className="sort-btn-group"
            role="group"
            aria-labelledby="sort-group-label"
          >
            <button
              type="button"
              className={sortOrder === 'default' ? 'sort-btn active' : 'sort-btn'}
              aria-pressed={sortOrder === 'default'}
              onClick={() => onSortChange('default')}
            >
              Default
            </button>
            <button
              type="button"
              className={sortOrder === 'desc' ? 'sort-btn active' : 'sort-btn'}
              aria-pressed={sortOrder === 'desc'}
              onClick={() => onSortChange('desc')}
            >
              High &rarr; Low
            </button>
            <button
              type="button"
              className={sortOrder === 'asc' ? 'sort-btn active' : 'sort-btn'}
              aria-pressed={sortOrder === 'asc'}
              onClick={() => onSortChange('asc')}
            >
              Low &rarr; High
            </button>
          </div>
        </div>
      </div>

      <div className="student-grid">
        {students.map((student, index) => (
          <StudentCard
            key={student.id}
            name={student.name}
            rollNumber={student.rollNumber}
            department={student.department}
            section={student.section}
            semester={student.semester}
            cgpa={student.cgpa}
            photo={student.photo}
            rank={sortOrder === 'desc' ? index + 1 : null}
          />
        ))}
      </div>
    </section>
  );
}

export default StudentList;
