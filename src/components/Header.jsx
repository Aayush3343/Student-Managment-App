function Header({ totalStudents, filteredStudents, averageCgpa }) {
  return (
    <header className="app-header">
      <div className="container header-inner">
        <div className="brand-block">
          <div className="brand-icon" aria-hidden="true">
            ET
          </div>
          <div>
            <h1>EduTrack</h1>
            <p className="header-subtitle">Student Registration &amp; Management System</p>
          </div>
        </div>

        <div className="stats-strip" aria-label="Student summary statistics">
          <div className="stat-pill">
            <span className="stat-label">Registered</span>
            <strong className="stat-value">{totalStudents}</strong>
          </div>
          <div className="stat-pill">
            <span className="stat-label">Showing</span>
            <strong className="stat-value">{filteredStudents}</strong>
          </div>
          <div className="stat-pill">
            <span className="stat-label">Avg CGPA</span>
            <strong className="stat-value">{averageCgpa}</strong>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
