import { useState } from 'react';
import Header from './components/Header.jsx';
import StudentList from './components/StudentList.jsx';
import Footer from './components/Footer.jsx';
import { PORTAL_INFO, STUDENTS_DATA } from './data/students.js';

function sortStudentsByCgpa(students, sortOrder) {
  const list = [...students];
  if (sortOrder === 'desc') {
    return list.sort((a, b) => b.cgpa - a.cgpa);
  }
  if (sortOrder === 'asc') {
    return list.sort((a, b) => a.cgpa - b.cgpa);
  }
  return list;
}

function App() {
  const [sortOrder, setSortOrder] = useState('default');

  const sortedStudents = sortStudentsByCgpa(STUDENTS_DATA, sortOrder);
  const totalStudents = STUDENTS_DATA.length;
  const averageCgpa = (
    STUDENTS_DATA.reduce((sum, student) => sum + student.cgpa, 0) /
    totalStudents
  ).toFixed(2);
  const highestCgpa = Math.max(
    ...STUDENTS_DATA.map((student) => student.cgpa)
  ).toFixed(2);
  const departmentCount = new Set(
    STUDENTS_DATA.map((student) => student.department)
  ).size;

  return (
    <div className="portal-shell">
      <Header
        university={PORTAL_INFO.university}
        location={PORTAL_INFO.location}
        website={PORTAL_INFO.website}
        websiteLabel={PORTAL_INFO.websiteLabel}
        email={PORTAL_INFO.email}
        phone={PORTAL_INFO.phone}
        logoUrl={PORTAL_INFO.logoUrl}
        title={PORTAL_INFO.title}
        subtitle={PORTAL_INFO.subtitle}
        session={PORTAL_INFO.session}
        stats={{
          totalStudents,
          averageCgpa,
          highestCgpa,
          departmentCount,
        }}
      />

      <main className="portal-main">
        <StudentList
          students={sortedStudents}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          sectionNote={PORTAL_INFO.sectionNote}
        />
      </main>

      <Footer
        university={PORTAL_INFO.university}
        location={PORTAL_INFO.location}
        website={PORTAL_INFO.website}
        websiteLabel={PORTAL_INFO.websiteLabel}
        email={PORTAL_INFO.email}
        phone={PORTAL_INFO.phone}
        logoUrl={PORTAL_INFO.logoUrl}
        session={PORTAL_INFO.session}
        note={PORTAL_INFO.footerNote}
        totalRecords={totalStudents}
      />
    </div>
  );
}

export default App;
