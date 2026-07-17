import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Flame,
  Clock,
  CheckCircle2,
  Circle,
  Lock,
  ListChecks,
  Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const progress = {
  percent: 42,
  currentCourse: "Blind 150",
  currentModule: "Trees",
  currentTopic: "Binary Search Tree",
};

type StatKey = "solved" | "remaining" | "streak" | "hours";
const stats: {
  key: StatKey;
  label: string;
  value: string;
  icon: typeof Flame;
  tone: string;
}[] = [
  {
    key: "solved",
    label: "Problems Solved",
    value: "63",
    icon: CheckCircle2,
    tone: "text-success",
  },
  {
    key: "remaining",
    label: "Problems Remaining",
    value: "87",
    icon: ListChecks,
    tone: "text-primary",
  },
  {
    key: "streak",
    label: "Current Streak",
    value: "12 days",
    icon: Flame,
    tone: "text-warning",
  },
  {
    key: "hours",
    label: "Hours Learned",
    value: "48h",
    icon: Clock,
    tone: "text-muted-foreground",
  },
];

const solvedBreakdown = [
  { name: "Blind 75", solved: 32, total: 75, unit: "Problems Solved" },
  { name: "Blind 150", solved: 63, total: 150, unit: "Problems Solved" },
  { name: "DBMS", solved: 13, total: 25, unit: "SQL Problems Solved" },
];

const remainingBreakdown = [
  { name: "Blind 75", remaining: 43, unit: "Problems Remaining" },
  { name: "Blind 150", remaining: 87, unit: "Problems Remaining" },
  { name: "DBMS", remaining: 12, unit: "SQL Problems Remaining" },
];

const backendStats = {
  name: "Backend Essentials",
  hours: 48,
  completed: 18,
  remaining: 12,
};

type NodeState = "completed" | "current" | "locked";
const roadmap: { topic: string; state: NodeState }[] = [
  { topic: "Arrays", state: "completed" },
  { topic: "Strings", state: "completed" },
  { topic: "Hashing", state: "completed" },
  { topic: "Linked Lists", state: "completed" },
  { topic: "Stacks", state: "completed" },
  { topic: "Queues", state: "completed" },
  { topic: "Binary Search", state: "completed" },
  { topic: "Trees", state: "current" },
  { topic: "BST", state: "current" },
  { topic: "Heap", state: "locked" },
  { topic: "Graphs", state: "locked" },
  { topic: "Dynamic Programming", state: "locked" },
  { topic: "Greedy", state: "locked" },
  { topic: "Backtracking", state: "locked" },
];

function CircularProgress({ value }: { value: number }) {
  const r = 88;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative h-56 w-56">
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
        <circle
          cx="100"
          cy="100"
          r={r}
          strokeWidth="12"
          className="fill-none stroke-muted"
        />
        <circle
          cx="100"
          cy="100"
          r={r}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="fill-none stroke-primary transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-4xl font-semibold tracking-tight">{value}%</div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">
          Complete
        </div>
      </div>
    </div>
  );
}

function HomePage() {
  const [openStat, setOpenStat] = useState<StatKey | null>(null);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Welcome back, Aditi
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Pick up where you left off and keep the streak going.
        </p>
      </div>

      <section className="grid gap-6 lg:grid-cols-12">
        {/* Progress card */}
        <Card className="lg:col-span-5 flex flex-col items-center gap-6 p-6 sm:p-8">
          <CircularProgress value={progress.percent} />
          <div className="w-full space-y-3 text-sm">
            <Row label="Current Course" value={progress.currentCourse} />
            <Row label="Current Module" value={progress.currentModule} />
            <Row label="Current Topic" value={progress.currentTopic} />
          </div>
          <Button size="lg" className="w-full gap-2">
            <Play className="h-4 w-4" /> Continue Learning
          </Button>
        </Card>

        {/* Stats + roadmap header */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => {
              const clickable = s.key !== "streak";
              const inner = (
                <>
                  <s.icon className={cn("h-5 w-5", s.tone)} />
                  <div className="mt-3 text-2xl font-semibold tracking-tight">
                    {s.value}
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">
                    {s.label}
                  </div>
                </>
              );
              const base = cn(
                "p-4 transition-all",
                clickable &&
                  "cursor-pointer text-left hover:-translate-y-0.5 hover:shadow-md hover:border-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              );
              return clickable ? (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setOpenStat(s.key)}
                  aria-label={`View ${s.label} details`}
                  className="text-left"
                >
                  <Card className={base}>{inner}</Card>
                </button>
              ) : (
                <Card key={s.label} className={base}>
                  {inner}
                </Card>
              );
            })}
          </div>

          <Card className="p-6">
            <div className="flex items-baseline justify-between">
              <div>
                <h2 className="text-lg font-semibold">DSA Roadmap</h2>
                <p className="text-xs text-muted-foreground">
                  Your interview prep learning path
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <Legend color="bg-success" label="Done" />
                <Legend color="bg-primary" label="Current" />
                <Legend color="bg-muted-foreground/40" label="Locked" />
              </div>
            </div>

            <ol className="mt-6 relative">
              <span
                className="absolute left-4 top-4 bottom-4 w-px bg-border"
                aria-hidden
              />
              {roadmap.map((n, i) => (
                <RoadmapItem
                  key={n.topic}
                  node={n}
                  index={i}
                  last={i === roadmap.length - 1}
                />
              ))}
            </ol>
          </Card>
        </div>
      </section>

      <StatsDialog openStat={openStat} onClose={() => setOpenStat(null)} />
    </div>
  );
}

function StatsDialog({
  openStat,
  onClose,
}: {
  openStat: StatKey | null;
  onClose: () => void;
}) {
  const open = openStat !== null && openStat !== "streak";
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        {openStat === "solved" && (
          <>
            <DialogHeader>
              <DialogTitle>Problems Solved</DialogTitle>
              <DialogDescription>
                Your progress across each course.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-2 space-y-4">
              {solvedBreakdown.map((c) => {
                const pct = Math.round((c.solved / c.total) * 100);
                return (
                  <div
                    key={c.name}
                    className="rounded-lg border border-border bg-muted/30 p-4"
                  >
                    <div className="flex items-baseline justify-between">
                      <div className="font-medium">{c.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {pct}%
                      </div>
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {c.solved} / {c.total} {c.unit}
                    </div>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
        {openStat === "remaining" && (
          <>
            <DialogHeader>
              <DialogTitle>Problems Remaining</DialogTitle>
              <DialogDescription>
                What's left to conquer in each course.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-2 space-y-3">
              {remainingBreakdown.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4"
                >
                  <div>
                    <div className="font-medium">{c.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {c.unit}
                    </div>
                  </div>
                  <div className="text-2xl font-semibold tracking-tight">
                    {c.remaining}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        {openStat === "hours" && (
          <>
            <DialogHeader>
              <DialogTitle>{backendStats.name}</DialogTitle>
              <DialogDescription>
                Time and lessons across this course.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-2 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <MetricTile value={`${backendStats.hours}h`} label="Learned" />
                <MetricTile value={backendStats.completed} label="Completed" />
                <MetricTile value={backendStats.remaining} label="Remaining" />
              </div>
              {(() => {
                const total = backendStats.completed + backendStats.remaining;
                const pct = Math.round((backendStats.completed / total) * 100);
                return (
                  <div className="rounded-lg border border-border bg-muted/30 p-4">
                    <div className="flex items-baseline justify-between">
                      <div className="text-sm font-medium">Lesson Progress</div>
                      <div className="text-xs text-muted-foreground">
                        {pct}%
                      </div>
                    </div>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })()}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function MetricTile({
  value,
  label,
}: {
  value: string | number;
  label: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 p-3 text-center">
      <div className="text-xl font-semibold tracking-tight">{value}</div>
      <div className="mt-0.5 text-[11px] uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border/60 pb-2 last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={cn("h-2 w-2 rounded-full", color)} />
      {label}
    </div>
  );
}

function RoadmapItem({
  node,
  index,
}: {
  node: { topic: string; state: NodeState };
  index: number;
  last: boolean;
}) {
  const styles = {
    completed: {
      dot: "bg-success text-white",
      text: "text-foreground",
      Icon: CheckCircle2,
      hover: "hover:bg-muted cursor-pointer",
    },
    current: {
      dot: "bg-primary text-primary-foreground ring-4 ring-primary/20",
      text: "text-foreground font-medium",
      Icon: Circle,
      hover: "hover:bg-muted cursor-pointer",
    },
    locked: {
      dot: "bg-muted text-muted-foreground",
      text: "text-muted-foreground",
      Icon: Lock,
      hover: "opacity-70",
    },
  }[node.state];

  return (
    <li
      className={cn(
        "group relative flex items-center gap-4 rounded-md py-2 pl-1 pr-3 transition-colors",
        styles.hover,
      )}
    >
      <span
        className={cn(
          "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold transition-transform group-hover:scale-105",
          styles.dot,
        )}
      >
        <styles.Icon className="h-4 w-4" />
      </span>
      <span className={cn("text-sm", styles.text)}>{node.topic}</span>
      <span className="ml-auto text-xs text-muted-foreground">
        {String(index + 1).padStart(2, "0")}
      </span>
      {node.state !== "locked" && (
        <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
      )}
    </li>
  );
}
