import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  Sparkles,
  BookOpen,
  Layers,
  Database,
  Server,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/purchases")({
  head: () => ({
    meta: [
      { title: "All Purchases — CodeBreakdowns" },
      {
        name: "description",
        content: "Browse and purchase interview prep courses and bundles.",
      },
    ],
  }),
  component: PurchasesPage,
});

type Course = {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: LucideIcon;
  tint: string;
  purchased: boolean;
};

const courses: Course[] = [
  {
    id: "blind75",
    name: "Blind 75",
    description: "The essential 75 questions every candidate should know.",
    price: 1499,
    icon: BookOpen,
    tint: "from-blue-500/15 to-blue-500/5",
    purchased: true,
  },
  {
    id: "blind150",
    name: "Blind 150",
    description: "The complete extended set for deep interview readiness.",
    price: 2499,
    icon: Layers,
    tint: "from-indigo-500/15 to-indigo-500/5",
    purchased: true,
  },
  {
    id: "backend",
    name: "Backend Essentials for Interviews",
    description: "System design fundamentals, APIs, caching, and scaling.",
    price: 2999,
    icon: Server,
    tint: "from-emerald-500/15 to-emerald-500/5",
    purchased: false,
  },
  {
    id: "dbms",
    name: "DBMS",
    description: "SQL, transactions, indexing, and database internals.",
    price: 1999,
    icon: Database,
    tint: "from-amber-500/15 to-amber-500/5",
    purchased: false,
  },
];

type Bundle = {
  id: string;
  name: string;
  courseIds: string[];
  discountPct: number;
};
const bundles: Bundle[] = [
  {
    id: "b1",
    name: "Bundle 1",
    courseIds: ["blind150", "backend"],
    discountPct: 25,
  },
  {
    id: "b2",
    name: "Bundle 2",
    courseIds: ["backend", "dbms"],
    discountPct: 20,
  },
];

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function PurchasesPage() {
  const owned = new Set(courses.filter((c) => c.purchased).map((c) => c.id));
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          All Purchases
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse individual courses and curated bundles.
        </p>
      </div>

      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Courses
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Bundles
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {bundles.map((b) => (
            <BundleCard key={b.id} bundle={b} owned={owned} />
          ))}
        </div>
      </section>
    </div>
  );
}

function CourseCard({ course }: { course: Course }) {
  const Icon = course.icon;
  return (
    <Card className="group flex flex-col overflow-hidden p-0 transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className={cn("relative h-28 bg-gradient-to-br", course.tint)}>
        <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-lg bg-background/80 text-primary shadow-sm backdrop-blur">
          <Icon className="h-5 w-5" />
        </div>
        {course.purchased && (
          <Badge className="absolute right-3 top-3 gap-1 bg-success text-white hover:bg-success">
            <Check className="h-3 w-3" /> Purchased
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold">{course.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {course.description}
        </p>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-lg font-semibold">{fmt(course.price)}</span>
          {course.purchased ? (
            <Button variant="secondary" size="sm">
              Open
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={() => toast.success(`${course.name} added to cart`)}
            >
              Purchase
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

function BundleCard({ bundle, owned }: { bundle: Bundle; owned: Set<string> }) {
  const items = bundle.courseIds.map((id) => courses.find((c) => c.id === id)!);
  const ownedItems = items.filter((c) => owned.has(c.id));
  const remainingItems = items.filter((c) => !owned.has(c.id));
  const originalTotal = items.reduce((s, c) => s + c.price, 0);
  const remainingOriginal = remainingItems.reduce((s, c) => s + c.price, 0);
  const bundledTotal = Math.round(
    originalTotal * (1 - bundle.discountPct / 100),
  );
  const remainingPrice = Math.round(
    remainingOriginal * (1 - bundle.discountPct / 100),
  );
  const fullyOwned = remainingItems.length === 0;
  const partiallyOwned = ownedItems.length > 0 && !fullyOwned;
  const savings = fullyOwned
    ? 0
    : partiallyOwned
      ? remainingOriginal - remainingPrice
      : originalTotal - bundledTotal;

  return (
    <Card className="flex flex-col p-6 transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold">{bundle.name}</h3>
            <Badge variant="secondary" className="text-xs">
              Save {bundle.discountPct}%
            </Badge>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {items.length} courses bundled together
          </p>
        </div>
        {fullyOwned && (
          <Badge className="gap-1 bg-success text-white hover:bg-success">
            <Check className="h-3 w-3" /> Bundle Purchased
          </Badge>
        )}
      </div>

      <ul className="mt-5 space-y-2">
        {items.map((c) => {
          const isOwned = owned.has(c.id);
          return (
            <li
              key={c.id}
              className="flex items-center justify-between rounded-lg border border-border/70 bg-muted/40 px-3 py-2 text-sm"
            >
              <div className="flex items-center gap-2">
                <c.icon className="h-4 w-4 text-muted-foreground" />
                <span
                  className={cn(
                    isOwned && "text-muted-foreground line-through",
                  )}
                >
                  {c.name}
                </span>
              </div>
              {isOwned ? (
                <span className="flex items-center gap-1 text-xs text-success">
                  <Check className="h-3 w-3" /> Owned
                </span>
              ) : (
                <span className="text-xs text-muted-foreground">
                  {fmt(c.price)}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-6 border-t border-border pt-4">
        {fullyOwned ? (
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              You own all courses in this bundle.
            </span>
            <Button variant="secondary" size="sm">
              Open Courses
            </Button>
          </div>
        ) : partiallyOwned ? (
          <>
            <div className="mb-3 rounded-md bg-primary/5 px-3 py-2 text-xs text-primary">
              You already own {ownedItems.length} course
              {ownedItems.length > 1 ? "s" : ""}. Pay only for what remains.
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-xs text-muted-foreground line-through">
                  {fmt(remainingOriginal)}
                </div>
                <div className="text-2xl font-semibold">
                  {fmt(remainingPrice)}
                </div>
                <div className="mt-0.5 text-xs text-success">
                  You save {fmt(savings)}
                </div>
              </div>
              <Button
                onClick={() => toast.success(`${bundle.name} added to cart`)}
              >
                Purchase Bundle
              </Button>
            </div>
          </>
        ) : (
          <div className="flex items-end justify-between">
            <div>
              <div className="text-xs text-muted-foreground line-through">
                {fmt(originalTotal)}
              </div>
              <div className="text-2xl font-semibold">{fmt(bundledTotal)}</div>
              <div className="mt-0.5 text-xs text-success">
                You save {fmt(savings)}
              </div>
            </div>
            <Button
              onClick={() => toast.success(`${bundle.name} added to cart`)}
            >
              Purchase Bundle
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
