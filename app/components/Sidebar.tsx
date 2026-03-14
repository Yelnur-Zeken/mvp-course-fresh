import Link from "next/link";
import Image from "next/image";

const personalItems = ["Personal plan", "Skills"];
const aiToolItems = ["Chat", "Assistants", "Automation"];
const resourceItems = ["Prompts library"];

export default function Sidebar() {
  return (
    <aside className="hidden h-screen w-[260px] shrink-0 border-r border-slate-200/80 bg-white/95 px-5 py-6 backdrop-blur md:flex md:flex-col">
      <div>
        <div className="mb-8">
          <Link href="/" className="group inline-flex items-center gap-3">
            <div className="overflow-hidden rounded-xl ring-1 ring-slate-200 transition group-hover:ring-violet-300">
              <Image
                src="/jobescape_logo.png"
                alt="Jobescape logo"
                width={36}
                height={36}
                className="h-9 w-9 object-cover"
              />
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900">Jobescape</p>
              <p className="text-xs text-slate-500">Course MVP</p>
            </div>
          </Link>
        </div>

        <nav className="space-y-6">
          <Section title="">
            {personalItems.map((item) => (
              <NavItem key={item} label={item} />
            ))}
          </Section>

          <Section title="AI tools">
            {aiToolItems.map((item) => (
              <NavItem key={item} label={item} />
            ))}
          </Section>

          <Section title="Resources">
            {resourceItems.map((item) => (
              <NavItem key={item} label={item} />
            ))}
          </Section>
        </nav>
      </div>

      <div className="mt-auto rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-3 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-violet-100">
            <Image
              src="/user_image.jpeg"
              alt="User avatar"
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900">Yelnur</p>
            <p className="text-xs text-slate-500">yelnur@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      {title ? (
        <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
          {title}
        </p>
      ) : null}
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function NavItem({ label }: { label: string }) {
  return (
    <Link
      href="#"
      className="group flex items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-violet-50 hover:text-violet-700"
    >
      <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-slate-300 transition group-hover:bg-violet-500" />
      {label}
    </Link>
  );
}
