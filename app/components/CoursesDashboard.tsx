import Link from "next/link";
import Image from "next/image";

const lessons = [
  {
    id: 1,
    title: "Setup & Tools",
    iconSrc: "/setup_tools.jpg",
    completed: true,
  },
  {
    id: 2,
    title: "Building the Landing with Claude Code",
    iconSrc: "/build_landing.jpg",
    completed: false,
  },
  {
    id: 3,
    title: "Polishing & Deploying on Vercel",
    iconSrc: "/deploy.jpg",
    completed: false,
  },
] as const;

export default function CoursesDashboard() {
  return (
    <div className="w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mb-6 md:hidden">
        <Link href="/" className="inline-flex items-center gap-3">
          <Image
            src="/jobescape_logo.png"
            alt="Jobescape logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-xl"
          />
          <div>
            <p className="text-base font-semibold text-slate-900">Jobescape</p>
            <p className="text-xs text-slate-500">Course MVP</p>
          </div>
        </Link>
      </div>

      <section className="animate-fade-up rounded-2xl border border-white/80 bg-white/90 p-5 shadow-sm ring-1 ring-slate-200/70 backdrop-blur sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
            7%
          </div>
          <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700 ring-1 ring-violet-200">
            Getting warmed up!
          </span>
        </div>

        <div
          className="h-2 overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
          aria-label="Personal plan progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={7}
        >
          <div className="progress-shine h-full w-[7%] rounded-full bg-gradient-to-r from-violet-600 to-indigo-600" />
        </div>
      </section>

      <section className="animate-fade-up mt-8 [animation-delay:80ms]">
        <h2 className="text-xl font-semibold text-slate-900">Courses</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <CourseCard title="Coming soon" subtitle="Course 0" disabled />
          <CourseCard
            title="Claude Code / Cursor - Build & Sell"
            subtitle="Course 1"
            active
          />
          <CourseCard title="Coming soon" subtitle="Course 2" disabled />
        </div>
      </section>

      <section className="animate-fade-up mt-8 rounded-2xl border border-white/80 bg-white/90 p-5 shadow-sm ring-1 ring-slate-200/70 backdrop-blur [animation-delay:120ms] sm:p-6">
        <h3 className="text-lg font-semibold text-slate-900">
          Module 1: Build & Sell your first Landing
        </h3>
        <p className="mt-1 text-sm text-slate-500">3 lessons</p>

        <div className="mt-5 space-y-3">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lesson/${lesson.id}`}
              className="group flex items-center gap-4 rounded-xl bg-white px-4 py-3 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                <Image
                  src={lesson.iconSrc}
                  alt={`${lesson.title} icon`}
                  fill
                  className="object-contain p-1.5 transition duration-500 group-hover:scale-105"
                  sizes="48px"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Lesson {lesson.id}
                </p>
                <p className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                  {lesson.title}
                </p>
              </div>

              <div className="shrink-0">
                {lesson.completed ? (
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckIcon />
                  </span>
                ) : (
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                    <span className="h-2 w-2 rounded-full bg-current" />
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function CourseCard({
  title,
  subtitle,
  active = false,
  disabled = false,
}: {
  title: string;
  subtitle: string;
  active?: boolean;
  disabled?: boolean;
}) {
  return (
    <article
      className={`group rounded-2xl border p-4 shadow-sm transition duration-300 ${
        active
          ? "border-violet-300 bg-gradient-to-br from-violet-50 to-indigo-50 shadow-violet-100/60"
          : "border-slate-200 bg-white"
      } ${disabled ? "opacity-60" : "hover:-translate-y-0.5 hover:shadow-md"}`}
    >
      <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/80 text-violet-600 shadow-sm">
        <CourseIcon />
      </div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {subtitle}
      </p>
      <h3 className="mt-1 text-sm font-semibold text-slate-900">{title}</h3>
    </article>
  );
}

function CourseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        d="M4 6.5C4 5.67 4.67 5 5.5 5h13c.83 0 1.5.67 1.5 1.5v11c0 .83-.67 1.5-1.5 1.5h-13c-.83 0-1.5-.67-1.5-1.5v-11Z"
        className="stroke-current"
        strokeWidth="1.5"
      />
      <path
        d="M8 9h8M8 12h5M8 15h6"
        className="stroke-current"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        d="m5 10 3 3 7-7"
        className="stroke-current"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
