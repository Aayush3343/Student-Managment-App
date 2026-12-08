export const DEPARTMENTS = ["CSE", "IT", "ECE", "AI & DS", "ME", "CE"];

export const ACADEMIC_YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

export const INITIAL_FORM_VALUES = {
  fullName: "",
  rollNumber: "",
  email: "",
  phone: "",
  department: "CSE",
  year: "2nd Year",
  cgpa: "",
};

/**
 * Validates student registration/edit form fields.
 * Checks required fields, formats, CGPA range, and uniqueness against existing students.
 */
export function validateStudentForm(values, existingStudents = [], editingId = null) {
  const errors = {};

  const fullName = values.fullName.trim();
  const rollNumber = values.rollNumber.trim().toUpperCase();
  const email = values.email.trim().toLowerCase();
  const phoneDigits = values.phone.replace(/\D/g, "");
  const cgpaRaw = String(values.cgpa).trim();

  if (fullName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  } else if (!/^[a-zA-Z\s.'-]+$/.test(fullName)) {
    errors.fullName = "Full name can only contain letters and spaces.";
  }

  if (!rollNumber) {
    errors.rollNumber = "Roll number is required.";
  } else if (!/^[A-Z0-9-]{3,16}$/.test(rollNumber)) {
    errors.rollNumber = "Use 3–16 alphanumeric characters or hyphens (e.g. CS2025-01).";
  } else {
    const duplicateRoll = existingStudents.some(
      (student) =>
        student.id !== editingId && student.rollNumber.toUpperCase() === rollNumber
    );
    if (duplicateRoll) {
      errors.rollNumber = "This roll number is already registered.";
    }
  }

  if (!email) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  } else {
    const duplicateEmail = existingStudents.some(
      (student) => student.id !== editingId && student.email.toLowerCase() === email
    );
    if (duplicateEmail) {
      errors.email = "A student with this email is already registered.";
    }
  }

  if (!phoneDigits) {
    errors.phone = "Phone number is required.";
  } else if (phoneDigits.length !== 10) {
    errors.phone = "Enter a valid 10-digit phone number.";
  }

  if (!DEPARTMENTS.includes(values.department)) {
    errors.department = "Please select a valid department.";
  }

  if (!ACADEMIC_YEARS.includes(values.year)) {
    errors.year = "Please select an academic year.";
  }

  if (cgpaRaw !== "") {
    const numericCgpa = Number(cgpaRaw);
    if (Number.isNaN(numericCgpa) || numericCgpa < 0 || numericCgpa > 10) {
      errors.cgpa = "CGPA must be a number between 0.00 and 10.00.";
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    normalized: {
      fullName,
      rollNumber,
      email,
      phone: phoneDigits,
      department: values.department,
      year: values.year,
      cgpa: cgpaRaw === "" ? null : Number(Number(cgpaRaw).toFixed(2)),
    },
  };
}

export function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
