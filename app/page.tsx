import studentsData from "@/students.json";
import WebringHeader from "@/components/WebringHeader";
import StudentList from "@/components/StudentList";
import InteractiveGraph from "@/components/InteractiveGraph";
import ThemeBar from "@/components/ThemeBar";
import Loader from "@/components/Loader";
import { Student } from "@/lib/types";
import { ensureStudentIds } from "@/lib/utils";

export default function Home() {
  const students = ensureStudentIds(studentsData as Student[]);

  return (
    <>
      <Loader />
      <div className="min-h-screen bg-background">
      <div className="w-full max-w-[100vw] px-4 py-8 lg:px-6 bg-background">
        <div className="grid grid-cols-1 lg:grid-cols-[40%_auto_1fr] gap-6 lg:gap-8">
          {/* Left Column: Interactive Graph */}
          <div className="lg:sticky lg:top-0 lg:h-screen">
            <InteractiveGraph students={students} />
          </div>

          {/* Middle Column: Theme Bar with Colored Circles */}
          <div className="hidden lg:flex justify-center h-screen -my-8 lg:sticky lg:top-0">
            <ThemeBar />
          </div>

          {/* Right Column: Header and Student List */}
          <div className="space-y-6 min-w-0 max-w-full overflow-hidden">
            <WebringHeader />
            <StudentList students={students} />
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
