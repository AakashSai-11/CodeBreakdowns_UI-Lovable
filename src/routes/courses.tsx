import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  ExternalLink,
  Play,
  PlayCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — CodeBreakdowns" },
      {
        name: "description",
        content: "Your enrolled courses on CodeBreakdowns.",
      },
    ],
  }),
  component: CoursesPage,
});

type Difficulty = "Easy" | "Medium" | "Hard";
type LessonStatus = "completed" | "current" | "todo";
type Lesson = {
  id: string;
  title: string;
  duration: string;
  difficulty: Difficulty;
  status: LessonStatus;
  prerequisites?: string[];
  objectives?: string[];
  description?: string;
  outcome?: string;
  leetcodeUrl?: string;
};
type Section = { id: string; title: string; lessons: Lesson[] };
type Course = { id: string; name: string; sections: Section[] };

const courses: Course[] = [
  {
    id: "blind150",
    name: "Blind 150",
    sections: [
      {
        id: "arrays",
        title: "Arrays",
        lessons: [
          {
            id: "two-sum",
            title: "Two Sum",
            duration: "12 min",
            difficulty: "Easy",
            status: "completed",
            prerequisites: ["Arrays basics", "Hash maps"],
            objectives: [
              "Understand the brute-force O(n²) approach",
              "Optimize using a hash map for O(n) lookup",
              "Return indices of the two numbers that add to target",
            ],
            description:
              "Given an array of integers and a target, return the indices of the two numbers such that they add up to target. This foundational problem introduces the pattern of trading space for time using a hash map — a technique that reappears across dozens of interview questions.",
            outcome:
              "You'll be able to spot the two-pointer vs hash-map trade-off and implement a clean single-pass solution.",
            leetcodeUrl: "https://leetcode.com/problems/two-sum/",
          },
          {
            id: "best-time",
            title: "Best Time to Buy and Sell Stock",
            duration: "18 min",
            difficulty: "Easy",
            status: "current",
            prerequisites: ["Arrays", "Basic greedy intuition"],
            objectives: [
              "Track the minimum price seen so far",
              "Maintain a running maximum profit",
              "Solve in a single pass with O(1) space",
            ],
            description:
              "You are given an array where prices[i] is the price of a given stock on day i. Find the maximum profit achievable from a single buy and sell. The elegant single-pass solution is the entry point into a family of stock-trading problems.",
            outcome:
              "You'll master the min-so-far pattern and understand how it generalises to more complex stock problems.",
            leetcodeUrl:
              "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
          },
          {
            id: "contains-dup",
            title: "Contains Duplicate",
            duration: "15 min",
            difficulty: "Easy",
            status: "todo",
            prerequisites: ["Sets", "Hashing"],
            objectives: [
              "Detect duplicates using a hash set",
              "Compare against sorting-based approaches",
            ],
            description:
              "Return true if any value appears at least twice in the array. Simple to state, but a great excuse to compare hashing, sorting, and bit-manipulation approaches side by side.",
            outcome:
              "You'll be able to reason about time/space trade-offs for uniqueness checks.",
            leetcodeUrl: "https://leetcode.com/problems/contains-duplicate/",
          },
        ],
      },
      { id: "strings", title: "Strings", lessons: [] },
      { id: "linked-lists", title: "Linked Lists", lessons: [] },
      { id: "stacks", title: "Stacks", lessons: [] },
      { id: "queues", title: "Queues", lessons: [] },
      { id: "binary-search", title: "Binary Search", lessons: [] },
      { id: "trees", title: "Trees", lessons: [] },
      { id: "graphs", title: "Graphs", lessons: [] },
      { id: "dp", title: "Dynamic Programming", lessons: [] },
      { id: "greedy", title: "Greedy", lessons: [] },
      { id: "backtracking", title: "Backtracking", lessons: [] },
    ],
  },
  {
    id: "blind75",
    name: "Blind 75",
    sections: [{ id: "arrays", title: "Arrays", lessons: [] }],
  },
  {
    id: "backend",
    name: "Backend Essentials",
    sections: [{ id: "intro", title: "Introduction", lessons: [] }],
  },
  {
    id: "dbms",
    name: "DBMS",
    sections: [{ id: "sql", title: "SQL Basics", lessons: [] }],
  },
];

const courseProgress: Record<string, { completed: number; total: number }> = {
  blind150: { completed: 63, total: 150 },
  blind75: { completed: 32, total: 75 },
  backend: { completed: 18, total: 30 },
  dbms: { completed: 13, total: 25 },
};

function CoursesPage() {
  const [courseId, setCourseId] = useState("blind150");
  const course = courses.find((c) => c.id === courseId)!;

  const firstLesson = useMemo(() => {
    for (const s of course.sections) {
      const cur = s.lessons.find((l) => l.status === "current");
      if (cur) return cur.id;
    }
    for (const s of course.sections) if (s.lessons[0]) return s.lessons[0].id;
    return null;
  }, [course]);

  const [lessonId, setLessonId] = useState<string | null>(firstLesson);

  // Reset lesson when switching course
  const handleCourseChange = (id: string) => {
    setCourseId(id);
    const next = courses.find((c) => c.id === id)!;
    let first: string | null = null;
    for (const s of next.sections) {
      const cur = s.lessons.find((l) => l.status === "current") ?? s.lessons[0];
      if (cur) {
        first = cur.id;
        break;
      }
    }
    setLessonId(first);
  };

  const lesson =
    (lessonId &&
      course.sections
        .flatMap((s) => s.lessons)
        .find((l) => l.id === lessonId)) ||
    null;

  const progress = courseProgress[course.id] ?? { completed: 0, total: 0 };
  const pct = progress.total
    ? Math.round((progress.completed / progress.total) * 100)
    : 0;

  const defaultOpenSection = useMemo(() => {
    for (const s of course.sections)
      if (s.lessons.some((l) => l.id === lessonId)) return s.id;
    return course.sections[0]?.id;
  }, [course, lessonId]);

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,20fr)_minmax(0,35fr)_minmax(0,45fr)]">
        {/* LEFT SIDEBAR */}
        <aside className="space-y-4">
          <Card className="p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Current Course
            </div>
            <Select value={courseId} onValueChange={handleCourseChange}>
              <SelectTrigger className="mt-2 h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {courses.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Card>

          <Card className="p-4">
            <div className="flex items-baseline justify-between">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Course Progress
              </div>
              <div className="text-lg font-semibold tracking-tight">{pct}%</div>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              {progress.completed} / {progress.total} Lessons Completed
            </div>
          </Card>

          <Card className="p-2">
            <ScrollArea className="h-[calc(100vh-22rem)] min-h-[400px] pr-2">
              <Accordion
                type="single"
                collapsible
                defaultValue={defaultOpenSection}
                className="w-full"
              >
                {course.sections.map((s) => (
                  <AccordionItem
                    key={s.id}
                    value={s.id}
                    className="border-b border-border/60 last:border-0"
                  >
                    <AccordionTrigger className="px-2 py-3 text-sm font-medium hover:no-underline">
                      <span className="flex items-center gap-2">
                        {s.title}
                        <span className="text-[11px] font-normal text-muted-foreground">
                          {s.lessons.length}
                        </span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-2">
                      {s.lessons.length === 0 ? (
                        <div className="px-2 py-3 text-xs text-muted-foreground">
                          Lessons coming soon.
                        </div>
                      ) : (
                        <ul className="space-y-1">
                          {s.lessons.map((l) => (
                            <li key={l.id}>
                              <button
                                type="button"
                                onClick={() => setLessonId(l.id)}
                                className={cn(
                                  "group w-full rounded-md px-2 py-2 text-left transition-colors",
                                  lessonId === l.id
                                    ? "bg-primary/10 text-foreground"
                                    : "hover:bg-muted",
                                )}
                              >
                                <div className="flex items-start gap-2">
                                  <StatusIcon status={l.status} />
                                  <div className="min-w-0 flex-1">
                                    <div className="truncate text-sm font-medium">
                                      {l.title}
                                    </div>
                                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-muted-foreground">
                                      <span>{l.duration}</span>
                                      <span>·</span>
                                      <DifficultyLabel
                                        difficulty={l.difficulty}
                                      />
                                    </div>
                                  </div>
                                </div>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ScrollArea>
          </Card>
        </aside>

        {/* CENTER — lesson info */}
        <section className="space-y-4">
          {lesson ? <LessonInfo lesson={lesson} /> : <EmptyLesson />}
        </section>

        {/* RIGHT — workspace */}
        <section className="space-y-4">
          <Workspace lesson={lesson} />
        </section>
      </div>
    </div>
  );
}

function StatusIcon({ status }: { status: LessonStatus }) {
  if (status === "completed")
    return <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />;
  if (status === "current")
    return <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />;
  return (
    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/60" />
  );
}

function DifficultyLabel({ difficulty }: { difficulty: Difficulty }) {
  const tone =
    difficulty === "Easy"
      ? "text-success"
      : difficulty === "Medium"
        ? "text-warning"
        : "text-destructive";
  return <span className={tone}>{difficulty}</span>;
}

function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const styles =
    difficulty === "Easy"
      ? "bg-success/10 text-success border-success/20"
      : difficulty === "Medium"
        ? "bg-warning/10 text-warning border-warning/30"
        : "bg-destructive/10 text-destructive border-destructive/20";
  return (
    <Badge variant="outline" className={cn("border", styles)}>
      {difficulty}
    </Badge>
  );
}

function LessonInfo({ lesson }: { lesson: Lesson }) {
  return (
    <>
      <Card className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <DifficultyBadge difficulty={lesson.difficulty} />
          <Badge variant="secondary" className="font-normal">
            {lesson.duration}
          </Badge>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          {lesson.title}
        </h1>
        {lesson.description && (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {lesson.description}
          </p>
        )}
      </Card>

      {lesson.prerequisites && lesson.prerequisites.length > 0 && (
        <InfoCard title="Prerequisites">
          <div className="flex flex-wrap gap-2">
            {lesson.prerequisites.map((p) => (
              <Badge key={p} variant="secondary" className="font-normal">
                {p}
              </Badge>
            ))}
          </div>
        </InfoCard>
      )}

      {lesson.objectives && lesson.objectives.length > 0 && (
        <InfoCard title="Learning Objectives">
          <ul className="space-y-2">
            {lesson.objectives.map((o) => (
              <li key={o} className="flex items-start gap-2 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </InfoCard>
      )}

      {lesson.outcome && (
        <InfoCard title="Expected Outcome">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {lesson.outcome}
          </p>
        </InfoCard>
      )}
    </>
  );
}

function InfoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-5">
      <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </div>
      {children}
    </Card>
  );
}

function EmptyLesson() {
  return (
    <Card className="flex min-h-[400px] flex-col items-center justify-center p-10 text-center">
      <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
        <ChevronDown className="h-6 w-6" />
      </div>
      <h2 className="mt-4 text-lg font-semibold">Pick a lesson to begin</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Expand a section on the left and select a lesson to see its details
        here.
      </p>
    </Card>
  );
}

function Workspace({ lesson }: { lesson: Lesson | null }) {
  const [notes, setNotes] = useState("");
  return (
    <>
      <Card className="overflow-hidden p-0">
        <div className="relative aspect-video w-full bg-gradient-to-br from-muted to-muted/50">
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-background/80 text-primary shadow-md backdrop-blur transition-transform hover:scale-105">
              <Play className="h-6 w-6 translate-x-0.5" />
            </div>
            <div className="mt-3 text-sm font-medium text-foreground/80">
              {lesson ? lesson.title : "Video Player"}
            </div>
            <div className="text-xs text-muted-foreground">
              Video coming soon
            </div>
          </div>
        </div>
      </Card>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          onClick={() => toast.success("Lesson bookmarked")}
          disabled={!lesson}
        >
          <Bookmark className="h-4 w-4" /> Bookmark
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          onClick={() => {
            if (lesson?.leetcodeUrl) window.open(lesson.leetcodeUrl, "_blank");
            else toast.message("LeetCode link not available yet");
          }}
          disabled={!lesson}
        >
          <ExternalLink className="h-4 w-4" /> Solve on LeetCode
        </Button>
        <Button
          size="sm"
          className="ml-auto gap-2"
          onClick={() => toast.success("Marked as complete")}
          disabled={!lesson}
        >
          <Check className="h-4 w-4" /> Mark as Complete
        </Button>
      </div>

      <Card className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Notes
          </div>
          <span className="text-[11px] text-muted-foreground">
            {notes.length} chars
          </span>
        </div>
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Jot down key ideas, edge cases, or your own explanation while you learn…"
          className="min-h-[200px] resize-y"
        />
      </Card>
    </>
  );
}
