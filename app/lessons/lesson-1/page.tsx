import LessonPageLayout from "@/app/lesson-layout";

export default function LessonOnePage() {
  return (
    <LessonPageLayout
      courseTitle="Build & Sell: AI Services Landing Page"
      lessonTitle="Lesson 1 - Setup & Tools"
      progress={40}
      buttonLabel="Continue"
      buttonHref="/lessons/lesson-2"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">Lesson video</h2>
        <div className="overflow-hidden rounded-xl bg-black shadow-sm">
          <iframe
            className="aspect-video w-full"
            src="https://www.youtube.com/embed/dz8qP-m-qYg"
            title="Lesson 1 video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">In this lesson</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>Set up your project folder and core landing page files.</li>
          <li>Install the tools needed for fast AI-assisted page building.</li>
          <li>Review the lesson workflow and how each module connects.</li>
          <li>Define your service niche and target client profile.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">
          Skills you&apos;ll pick up
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>Environment setup for modern web projects.</li>
          <li>AI prompt structuring for landing page copy.</li>
          <li>Tool selection for quick design and iteration.</li>
          <li>Planning a high-converting page section-by-section.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">
          What you&apos;ll build
        </h2>
        <p className="mt-3 leading-7">
          You&apos;ll create a focused AI services landing page that explains your
          offer, builds trust, and drives visitors toward a clear call to
          action. This starter version will be easy to customize for different
          clients and service packages.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">
          Materials for this lesson
        </h2>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
          <code>npx create-next-app@latest .</code>
        </pre>
      </section>
    </LessonPageLayout>
  );
}
