"use client";

import { useState, useMemo } from "react";
import { Student } from "@/lib/types";

interface StudentListProps {
  students: Student[];
}

export default function StudentList({ students }: StudentListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return students;
    
    const query = searchQuery.toLowerCase();
    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(query) ||
        student.year.toString().includes(query) ||
        student.url.toLowerCase().includes(query)
    );
  }, [students, searchQuery]);

  return (
    <div className="space-y-4 min-w-0 max-w-full">
      <input
        type="text"
        placeholder="Search by name, year or url..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full max-w-full px-4 py-2 border border-scarlet rounded focus:outline-none focus:ring-2 focus:ring-scarlet focus:ring-offset-1 box-border"
      />
      
      <div className="overflow-x-auto max-w-full">
        <table className="w-full min-w-0 table-fixed">
          <thead>
            <tr className="border-b-2 border-scarlet">
              <th className="text-left py-2 px-2 text-sm font-bold uppercase text-scarlet w-1/3">
                NAME
              </th>
              <th className="text-left py-2 px-2 text-sm font-bold uppercase text-scarlet w-1/6">
                YEAR
              </th>
              <th className="text-left py-2 px-2 text-sm font-bold uppercase text-scarlet w-1/2">
                URL
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student, index) => (
              <tr
                key={student.id}
                className={`border-b border-border ${
                  index < filteredStudents.length - 1 ? "" : ""
                }`}
              >
                <td className="py-3 px-2 text-sm text-foreground break-words">
                  {student.name}
                </td>
                <td className="py-3 px-2 text-sm text-foreground">
                  {student.year}
                </td>
                <td className="py-3 px-2 text-sm overflow-hidden">
                  <a
                    href={student.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-scarlet underline hover:no-underline break-all block truncate"
                    title={student.url.replace(/^https?:\/\//, "")}
                  >
                    {student.url.replace(/^https?:\/\//, "")}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

