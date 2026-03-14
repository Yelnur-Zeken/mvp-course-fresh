import { notFound, redirect } from "next/navigation";

type LessonPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function LessonRedirectPage({ params }: LessonPageProps) {
  const { id } = await params;

  if (id === "1") {
    redirect("/lessons/lesson-1");
  }

  if (id === "2") {
    redirect("/lessons/lesson-2");
  }

  if (id === "3") {
    redirect("/lessons/lesson-3");
  }

  notFound();
}
