import Link from "next/link";

type LessonPageLayoutProps = {
  courseTitle: string;
  lessonTitle: string;
  progress: number;
  buttonLabel?: string;
  buttonHref?: string;
  children: React.ReactNode;
};

export default function LessonPageLayout({
  courseTitle,
  lessonTitle,
  progress,
  buttonLabel = "Continue",
  buttonHref = "#",
  children,
}: LessonPageLayoutProps) {
  const normalizedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8 sm:py-12">
      <div className="mx-auto flex w-full max-w-[800px] flex-col gap-6">
        <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-2 flex items-center justify-between gap-3 text-sm text-gray-600">
            <p className="font-medium">{courseTitle}</p>
            <p>{normalizedProgress}% complete</p>
          </div>
          <div
            className="h-2 w-full overflow-hidden rounded-full bg-gray-200"
            aria-label="Course progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={normalizedProgress}
          >
            <div
              className="h-full rounded-full bg-indigo-600 transition-all"
              style={{ width: `${normalizedProgress}%` }}
            />
          </div>
        </div>

        <main className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-500"
          >
            <span aria-hidden>←</span>
            Back to dashboard
          </Link>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
            {lessonTitle}
          </h1>
          <div className="mt-6 space-y-8 text-gray-700">{children}</div>

          <div className="mt-10 border-t border-gray-200 pt-6">
            <Link
              href={buttonHref}
              className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:w-auto"
            >
              {buttonLabel}
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
