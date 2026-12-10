import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { LessonPlayer } from "@/components/learn/lesson-player";
import { requireUser } from "@/lib/auth/guards";
import { getCompletedByPath, getLessonDraft } from "@/lib/db/queries";
import {
  findLesson,
  getNextLesson,
  isLessonUnlocked,
} from "@/lib/content/loader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ path: string; lesson: string }>;
}): Promise<Metadata> {
  const { path, lesson } = await params;
  const found = findLesson(path, lesson);
  return { title: found?.lesson.title ?? "Lesson" };
}

export default async function LearnPage({
  params,
}: {
  params: Promise<{ path: string; lesson: string }>;
}) {
  const { path: pathSlug, lesson: lessonId } = await params;
  const user = await requireUser();

  const found = findLesson(pathSlug, lessonId);
  if (!found) notFound();

  const completed = await getCompletedByPath(user.id, found.path.id);
  if (!isLessonUnlocked(found.path, lessonId, completed)) {
    redirect(`/courses/${pathSlug}`);
  }

  const next = getNextLesson(found.path, lessonId);
  const draft = await getLessonDraft(user.id, lessonId);

  return (
    <LessonPlayer
      lesson={found.lesson}
      pathId={found.path.id}
      pathTitle={found.path.title}
      stageTitle={found.stage.title}
      language={found.path.language}
      initialCodes={draft ?? undefined}
      nextLesson={
        next ? { id: next.lesson.id, title: next.lesson.title } : undefined
      }
      alreadyCompleted={completed.has(lessonId)}
    />
  );
}
