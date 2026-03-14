import LessonPageLayout from "@/app/lesson-layout";

export default function LessonThreePage() {
  return (
    <LessonPageLayout
      courseTitle="Build & Sell: AI Services Landing Page"
      lessonTitle="Lesson 3 - Polishing & Deploying on Vercel"
      progress={90}
      buttonLabel="Finish"
      buttonHref="/"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">Lesson video</h2>
        <div className="overflow-hidden rounded-xl bg-black shadow-sm">
          <iframe
            className="aspect-video w-full"
            src="https://www.youtube.com/embed/XwW3MThhmpM"
            title="Lesson 3 video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">In this lesson</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>Refine spacing, typography, and visual hierarchy.</li>
          <li>Review mobile responsiveness and fix layout edge cases.</li>
          <li>Deploy the landing page to Vercel.</li>
          <li>Run a final QA checklist before sharing the live link.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">
          Skills you&apos;ll pick up
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>UI polish techniques for better visual consistency.</li>
          <li>Deployment workflow with Vercel.</li>
          <li>Pre-launch quality checks and bug triage.</li>
          <li>Publishing and sharing a production-ready URL.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">
          What you&apos;ll build
        </h2>
        <p className="mt-3 leading-7">
          You&apos;ll deliver a polished, live AI services landing page deployed on
          Vercel with improved UX details, cleaner visuals, and a final version
          you can confidently share with prospects.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">
          Materials for this lesson
        </h2>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
          <code>{`git init
git add -A
git commit -m "Initial commit: FixIt Pro landing"

git branch -M main
git remote add origin https://github.com/your_username/landing_handyman.git
git push -u origin main`}</code>
        </pre>
      </section>
    </LessonPageLayout>
  );
}
