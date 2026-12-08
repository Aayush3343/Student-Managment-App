import StudentCard from "./StudentCard";

function StudentList({
  students,
  editingId,
  hasActiveFilters,
  onEdit,
  onDelete,
  onResetFilters,
}) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <h3>{hasActiveFilters ? "No matching students found" : "No students registered yet"}</h3>
        <p>
          {hasActiveFilters
            ? "Try adjusting your search keyword or department/year filters."
            : "Use the registration form to add your first student record."}
        </p>
        {hasActiveFilters && (
          <button type="button" className="btn btn-secondary" onClick={onResetFilters}>
            Clear Search &amp; Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="student-grid">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          isEditing={student.id === editingId}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default StudentList;
