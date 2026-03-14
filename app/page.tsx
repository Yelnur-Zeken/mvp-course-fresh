import CoursesDashboard from "@/app/components/CoursesDashboard";
import Sidebar from "@/app/components/Sidebar";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 md:flex">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-[28%] h-72 w-72 rounded-full bg-violet-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-indigo-200/35 blur-3xl"
      />
      <Sidebar />
      <main className="relative z-10 w-full md:h-screen md:overflow-y-auto">
        <CoursesDashboard />
      </main>
    </div>
  );
}
