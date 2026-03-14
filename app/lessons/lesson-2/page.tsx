import LessonPageLayout from "@/app/lesson-layout";

export default function LessonTwoPage() {
  return (
    <LessonPageLayout
      courseTitle="Build & Sell: AI Services Landing Page"
      lessonTitle="Lesson 2 - Building the Landing with Claude Code"
      progress={65}
      buttonLabel="Continue"
      buttonHref="/lessons/lesson-3"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">Lesson video</h2>
        <div className="overflow-hidden rounded-xl bg-black shadow-sm">
          <iframe
            className="aspect-video w-full"
            src="https://www.youtube.com/embed/gsG9-Us-EXo"
            title="Lesson 2 video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">In this lesson</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>Set up the main page structure for your landing page.</li>
          <li>Create hero, benefits, and CTA sections with Claude Code.</li>
          <li>Use reusable components for faster page iteration.</li>
          <li>Connect section content to your AI service offer.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">
          Skills you&apos;ll pick up
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>Building responsive page sections with Tailwind CSS.</li>
          <li>Prompting Claude Code for production-style UI output.</li>
          <li>Structuring components for maintainable front-end code.</li>
          <li>Fast implementation workflow from idea to working page.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">
          What you&apos;ll build
        </h2>
        <p className="mt-3 leading-7">
          You&apos;ll build the core landing page itself: a complete first version
          with hero content, benefit blocks, social proof placeholders, and a
          clear call-to-action section tailored to your AI services.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-900">
          Materials for this lesson
        </h2>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
          <code>{`You are an expert Next.js and Tailwind CSS developer.

Transform this page into a one-page landing for a local handyman service called "FixIt Pro" in San-Diego.

Create these sections, in this order:

1) Hero
   - Big headline: "Reliable home repairs in 24 hours".
   - Subheading: one short sentence about fixing small problems quickly and professionally.
   - Primary button: "Request a quote".
   - Secondary text with WhatsApp / phone contact placeholder.

2) Services
   - Section title: "Services we handle".
   - 3-4 cards for:
     - Electrical repairs
     - Plumbing
     - Furniture assembly
     - Small home fixes
   - Each card: icon placeholder, short 1-2 line description.

3) Why choose us
   - Section title: "Why clients choose FixIt Pro".
   - 3-4 bullet points, for example:
     - Transparent pricing, no hidden fees
     - Photos before & after each job
     - Licensed and insured
     - Same-day visits in San-Diego

4) Before / After
   - Section title: "Before & after".
   - 2-3 simple image placeholders (for now use gray boxes with labels "Before" and "After").

5) Reviews
   - Section title: "What our clients say".
   - 3 short testimonials with names and areas (e.g. "Anna, Downtown").

6) Final call to action
   - Repeat the CTA: "Need help today? Request a quote now".
   - Button: "Request a quote".
   - Show WhatsApp and phone placeholders (e.g. "WhatsApp: +1 (000) 000-0000").

Style:
- Use Tailwind CSS for spacing and typography.
- Light background, white cards, rounded corners, soft shadows.
- Make the layout responsive for mobile (stack sections).`}</code>
        </pre>
      </section>
    </LessonPageLayout>
  );
}
