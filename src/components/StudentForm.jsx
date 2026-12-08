import { useEffect, useState } from "react";
import {
  ACADEMIC_YEARS,
  DEPARTMENTS,
  INITIAL_FORM_VALUES,
  validateStudentForm,
} from "../utils/validation";

function StudentForm({ editingStudent, existingStudents, onSaveStudent, onCancelEdit }) {
  const [values, setValues] = useState(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const isEditing = Boolean(editingStudent);

  useEffect(() => {
    if (editingStudent) {
      setValues({
        fullName: editingStudent.fullName,
        rollNumber: editingStudent.rollNumber,
        email: editingStudent.email,
        phone: editingStudent.phone,
        department: editingStudent.department,
        year: editingStudent.year,
        cgpa: editingStudent.cgpa ?? "",
      });
      setErrors({});
      setTouched({});
    } else {
      setValues(INITIAL_FORM_VALUES);
      setErrors({});
      setTouched({});
    }
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name] || errors[name]) {
      const validation = validateStudentForm(
        nextValues,
        existingStudents,
        editingStudent?.id ?? null
      );
      setErrors((prev) => ({ ...prev, [name]: validation.errors[name] }));
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const validation = validateStudentForm(
      values,
      existingStudents,
      editingStudent?.id ?? null
    );
    setErrors((prev) => ({ ...prev, [name]: validation.errors[name] }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validation = validateStudentForm(
      values,
      existingStudents,
      editingStudent?.id ?? null
    );

    if (!validation.isValid) {
      setErrors(validation.errors);
      setTouched({
        fullName: true,
        rollNumber: true,
        email: true,
        phone: true,
        department: true,
        year: true,
        cgpa: true,
      });
      return;
    }

    onSaveStudent(validation.normalized);
    if (!isEditing) {
      setValues(INITIAL_FORM_VALUES);
      setErrors({});
      setTouched({});
    }
  }

  function handleReset() {
    if (isEditing) {
      onCancelEdit();
      return;
    }
    setValues(INITIAL_FORM_VALUES);
    setErrors({});
    setTouched({});
  }

  return (
    <section className="panel form-panel" aria-labelledby="form-heading">
      <div className="panel-header">
        <div>
          <span className="panel-kicker">{isEditing ? "Edit Mode" : "New Entry"}</span>
          <h2 id="form-heading">
            {isEditing ? "Update Student Details" : "Register Student"}
          </h2>
        </div>
        {isEditing && (
          <span className="editing-badge">Editing {editingStudent.rollNumber}</span>
        )}
      </div>

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className={`form-field ${errors.fullName ? "has-error" : ""}`}>
          <label htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="e.g. Aayush Sharma"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {errors.fullName && <span className="error-text">{errors.fullName}</span>}
        </div>

        <div className="form-row">
          <div className={`form-field ${errors.rollNumber ? "has-error" : ""}`}>
            <label htmlFor="rollNumber">Roll Number *</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="e.g. CS2025-01"
              value={values.rollNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            {errors.rollNumber && <span className="error-text">{errors.rollNumber}</span>}
          </div>

          <div className={`form-field ${errors.phone ? "has-error" : ""}`}>
            <label htmlFor="phone">Phone (10 digits) *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="e.g. 9876543210"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              required
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>
        </div>

        <div className={`form-field ${errors.email ? "has-error" : ""}`}>
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g. student@college.edu"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-row three-col">
          <div className={`form-field ${errors.department ? "has-error" : ""}`}>
            <label htmlFor="department">Department *</label>
            <select
              id="department"
              name="department"
              value={values.department}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && <span className="error-text">{errors.department}</span>}
          </div>

          <div className={`form-field ${errors.year ? "has-error" : ""}`}>
            <label htmlFor="year">Year *</label>
            <select
              id="year"
              name="year"
              value={values.year}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {ACADEMIC_YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            {errors.year && <span className="error-text">{errors.year}</span>}
          </div>

          <div className={`form-field ${errors.cgpa ? "has-error" : ""}`}>
            <label htmlFor="cgpa">CGPA (0–10)</label>
            <input
              id="cgpa"
              name="cgpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              placeholder="e.g. 9.28"
              value={values.cgpa}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.cgpa && <span className="error-text">{errors.cgpa}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditing ? "Save Changes" : "Register Student"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            {isEditing ? "Cancel Edit" : "Clear Form"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
