import { Student } from "./types";

/**
 * Student with guaranteed ID (non-optional)
 */
export interface StudentWithId extends Student {
  id: string;
}

/**
 * Generates a unique ID for a student based on their name, year, and URL
 * This ensures uniqueness even if students have the same name
 */
export function generateStudentId(student: Student): string {
  if (student.id) {
    return student.id;
  }
  
  // Create a unique ID from name, year, and URL
  const nameSlug = student.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  const urlSlug = student.url.replace(/^https?:\/\//, '').replace(/[^a-z0-9.-]/gi, '-');
  return `${nameSlug}-${student.year}-${urlSlug}`.substring(0, 100); // Limit length
}

/**
 * Ensures all students have an ID, generating one if missing
 */
export function ensureStudentIds(students: Student[]): StudentWithId[] {
  return students.map(student => ({
    ...student,
    id: generateStudentId(student),
  })) as StudentWithId[];
}

