import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import SearchFilterBar from "./components/SearchFilterBar";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

const STORAGE_KEY = "edutrack-students-v1";

const DEFAULT_STUDENTS = [
  {
    id: "stu-1",
    fullName: "Aarav Mehta",
    rollNumber: "CS2025-01",
    email: "aarav.mehta@college.edu",
    phone: "9876543210",
    department: "CSE",
    year: "2nd Year",
    cgpa: 9.15,
  },
  {
    id: "stu-2",
    fullName: "Priya Verma",
    rollNumber: "IT2025-14",
    email: "priya.verma@college.edu",
    phone: "9812345670",
    department: "IT",
    year: "2nd Year",
    cgpa: 8.9,
  },
  {
    id: "stu-3",
    fullName: "Rohan Nair",
    rollNumber: "EC2024-08",
    email: "rohan.nair@college.edu",
    phone: "9765432109",
    department: "ECE",
    year: "3rd Year",
    cgpa: 8.45,
  },
];

function loadInitialStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to default seed data if storage is unavailable
  }
  return DEFAULT_STUDENTS;
}

function App() {
  const [students, setStudents] = useState(loadInitialStudents);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("ALL");
  const [yearFilter, setYearFilter] = useState("ALL");
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Ignore storage quota errors
    }
  }, [students]);

  useEffect(() => {
    if (!statusMessage) return undefined;
    const timer = setTimeout(() => setStatusMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [statusMessage]);

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return students.filter((student) => {
      const matchesQuery =
        !query ||
        student.fullName.toLowerCase().includes(query) ||
        student.rollNumber.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query);

      const matchesDepartment =
        departmentFilter === "ALL" || student.department === departmentFilter;

      const matchesYear = yearFilter === "ALL" || student.year === yearFilter;

      return matchesQuery && matchesDepartment && matchesYear;
    });
  }, [students, searchQuery, departmentFilter, yearFilter]);

  const averageCgpa = useMemo(() => {
    const withCgpa = students.filter(
      (s) => s.cgpa !== null && s.cgpa !== undefined && !Number.isNaN(Number(s.cgpa))
    );
    if (withCgpa.length === 0) return "—";
    const sum = withCgpa.reduce((acc, s) => acc + Number(s.cgpa), 0);
    return (sum / withCgpa.length).toFixed(2);
  }, [students]);

  const hasActiveFilters =
    searchQuery.trim() !== "" || departmentFilter !== "ALL" || yearFilter !== "ALL";

  function handleSaveStudent(studentData) {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingStudent.id
            ? { ...studentData, id: editingStudent.id }
            : student
        )
      );
      setStatusMessage({
        type: "success",
        text: `Updated record for ${studentData.fullName} (${studentData.rollNumber}).`,
      });
      setEditingStudent(null);
      return;
    }

    const newStudent = {
      ...studentData,
      id: `stu-${Date.now()}`,
    };
    setStudents((prev) => [newStudent, ...prev]);
    setStatusMessage({
      type: "success",
      text: `Registered ${studentData.fullName} (${studentData.rollNumber}).`,
    });
  }

  function handleEditStudent(student) {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDeleteStudent(studentId) {
    const target = students.find((s) => s.id === studentId);
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
    if (editingStudent?.id === studentId) {
      setEditingStudent(null);
    }
    if (target) {
      setStatusMessage({
        type: "info",
        text: `Removed ${target.fullName} (${target.rollNumber}).`,
      });
    }
  }

  function handleResetFilters() {
    setSearchQuery("");
    setDepartmentFilter("ALL");
    setYearFilter("ALL");
  }

  return (
    <div className="app-shell">
      <Header
        totalStudents={students.length}
        filteredStudents={filteredStudents.length}
        averageCgpa={averageCgpa}
      />

      <main className="container main-layout">
        <aside className="sidebar-col">
          <StudentForm
            editingStudent={editingStudent}
            existingStudents={students}
            onSaveStudent={handleSaveStudent}
            onCancelEdit={() => setEditingStudent(null)}
          />
        </aside>

        <section className="directory-col" aria-labelledby="directory-heading">
          <div className="panel directory-panel">
            <div className="panel-header">
              <div>
                <span className="panel-kicker">Directory</span>
                <h2 id="directory-heading">Registered Students</h2>
              </div>
              <span className="count-badge">
                {filteredStudents.length} of {students.length}
              </span>
            </div>

            {statusMessage && (
              <div className={`toast-banner ${statusMessage.type}`} role="status">
                {statusMessage.text}
              </div>
            )}

            <SearchFilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              departmentFilter={departmentFilter}
              onDepartmentChange={setDepartmentFilter}
              yearFilter={yearFilter}
              onYearChange={setYearFilter}
              hasActiveFilters={hasActiveFilters}
              onResetFilters={handleResetFilters}
            />

            <StudentList
              students={filteredStudents}
              editingId={editingStudent?.id ?? null}
              hasActiveFilters={hasActiveFilters}
              onEdit={handleEditStudent}
              onDelete={handleDeleteStudent}
              onResetFilters={handleResetFilters}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
