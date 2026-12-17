
"use cache";

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  ChartColumn,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  FileSpreadsheet,
  History,
  Landmark,
  Lock,
  Menu,
  ShieldCheck,
  Target,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";

import { Meter } from "@/components/dashboard/meter";
import { TzStripe } from "@/components/layout/tz-stripe";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { ROLE_HINT } from "@/components/users/types";
import { ALL_PERMISSIONS } from "@/lib/cdpms/permissions";
import {
  percent,
  sampleRows,
  summarize,
  TONE_TEXT,
  toneOf,
} from "@/lib/cdpms/report";
import { roleDefs } from "@/lib/cdpms/roles";
import { aboutInfo } from "@/lib/cdpms/settings";
import { navigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "CDPMS | Community Development Performance Management System",
  description:
    "Plan goals, assign officers, report quarterly activities with evidence, review and approve them, and produce Fomu Na. 3 reports for community development offices in Tanzania.",
  openGraph: {
    title: "CDPMS | Community Development Performance Management System",
    description:
      "From annual goals to approved quarterly reports: one accountable workflow for community development offices.",
    type: "website",
  },
};

const APP_HREF = "/dashboard";

const NAV = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#workflow" },
  { label: "Accountability", href: "#accountability" },
  { label: "Roles", href: "#roles" },
];

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const btnGold = cn(
  "group inline-flex items-center justify-center gap-2 rounded-lg bg-sidebar-primary px-6 py-3 text-sm font-semibold text-sidebar-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-sidebar-primary/90 hover:shadow-md active:translate-y-0",
  focus,
);

const btnGhostDark = cn(
  "inline-flex items-center justify-center gap-2 rounded-lg border border-sidebar-border bg-sidebar-accent/30 px-6 py-3 text-sm font-semibold text-sidebar-foreground transition-all duration-200 hover:border-sidebar-primary/40 hover:bg-sidebar-accent",
  focus,
);

const FEATURES: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Planning and Goals",
    text: "Set annual goals with quarterly targets for each financial year, running July to June.",
    icon: Target,
  },
  {
    title: "Goal Assignment",
    text: "Supervisors assign each goal to an officer with a target, a deadline and a priority.",
    icon: UserRoundCheck,
  },
  {
    title: "Activities and Evidence",
    text: "Officers report results each quarter and attach registers, minutes and photos as proof.",
    icon: ClipboardList,
  },
  {
    title: "Review and Approval",
    text: "Supervisors approve, return or reject reports. A comment is required when returning or rejecting.",
    icon: ClipboardCheck,
  },
  {
    title: "Performance Tracking",
    text: "Quarter and annual progress, rankings and trends, coloured green, gold or red by status.",
    icon: ChartColumn,
  },
  {
    title: "Fomu Na. 3 Reports",
    text: "The quarterly implementation table in its official layout, ready to print or export as CSV.",
    icon: FileSpreadsheet,
  },
];

const ALSO = [
  "Notifications",
  "Supervisor dashboard",
  "Roles and permissions",
  "Settings",
];

const STEPS = [
  {
    title: "Plan",
    text: "Create annual goals and split them into quarterly targets.",
    module: "Planning",
  },
  {
    title: "Assign",
    text: "Give each goal to an officer with a deadline.",
    module: "Goal Assignment",
  },
  {
    title: "Report",
    text: "Record the quarter's results and attach evidence.",
    module: "Activities",
  },
  {
    title: "Review",
    text: "A supervisor approves, returns or rejects the report.",
    module: "Approvals",
  },
  {
    title: "Publish",
    text: "Approved results flow into Fomu Na. 3 and performance.",
    module: "Reports",
  },
];

const SAFEGUARDS: {
  title: string;
  text: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Evidence is locked on submission",
    text: "Files can be added or removed only while a report is a draft or returned. After that, the record is fixed.",
    icon: Lock,
  },
  {
    title: "No approving your own work",
    text: "Reviewers can decide on other officers' reports, never their own.",
    icon: ShieldCheck,
  },
  {
    title: "A timeline on every report",
    text: "Each report keeps who did what and when, from first draft to final decision.",
    icon: History,
  },
  {
    title: "Permissions per module and action",
    text: "Roles control exactly who can view, create, update, approve or delete in every module.",
    icon: Bell,
  },
];

export default async function Home() {
  const summary = summarize(sampleRows);
  const modules = navigation.main.length + navigation.secondary.length;
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Skip to content
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-sidebar-border/80 bg-sidebar/95 text-sidebar-foreground shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className={cn(
              "group flex shrink-0 items-center gap-3 rounded-lg",
              focus,
            )}
            aria-label="CDPMS home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Landmark className="h-5 w-5" aria-hidden />
            </span>

            <span className="leading-tight">
              <span className="block text-base font-bold tracking-wide">
                CDPMS
              </span>
              <span className="hidden text-[11px] text-sidebar-foreground/60 sm:block">
                Community Development Performance
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground",
                  focus,
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <Link
              href={APP_HREF}
              className={cn(
                "hidden items-center gap-2 rounded-lg bg-sidebar-primary px-4 py-2.5 text-sm font-semibold text-sidebar-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-sidebar-primary/90 hover:shadow-md sm:inline-flex",
                focus,
              )}
            >
              Open System
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>

            <details className="group relative md:hidden">
              <summary
                className={cn(
                  "flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg transition-colors hover:bg-sidebar-accent [&::-webkit-details-marker]:hidden",
                  focus,
                )}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" aria-hidden />
              </summary>

              <div className="absolute right-0 mt-3 w-60 rounded-xl border border-sidebar-border bg-sidebar p-2 shadow-2xl">
                <div className="px-3 py-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">
                    Navigation
                  </p>
                </div>

                {NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="block rounded-lg px-3 py-2.5 text-sm text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  >
                    {item.label}
                  </a>
                ))}

                <div className="my-2 border-t border-sidebar-border" />

                <Link
                  href={APP_HREF}
                  className="flex items-center justify-center gap-2 rounded-lg bg-sidebar-primary px-3 py-2.5 text-sm font-semibold text-sidebar-primary-foreground"
                >
                  Open System
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-sidebar text-sidebar-foreground">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.055]"
            style={{
              backgroundImage:
                "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse at 70% 40%, black, transparent 75%)",
            }}
          />

          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 h-136 w-136 rounded-full bg-sidebar-primary/10 blur-3xl"
          />

          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-48 -left-40 h-120 w-120 rounded-full bg-sidebar-accent/60 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:py-28">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-sidebar-border bg-sidebar-accent/60 px-4 py-2 text-xs font-medium text-sidebar-foreground/90 shadow-sm sm:text-sm">
                <span
                  aria-hidden
                  className="h-2 w-2 rounded-full bg-sidebar-primary shadow-[0_0_12px] shadow-sidebar-primary/60"
                />
                Mfumo wa Usimamizi wa Utendaji wa Maendeleo ya Jamii
              </p>

              <h1 className="mt-7 text-balance text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.65rem]">
                From annual goals to{" "}
                <span className="text-sidebar-primary">
                  approved quarterly reports
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-pretty text-base leading-8 text-sidebar-foreground/75 sm:text-lg">
                CDPMS gives community development offices one accountable
                workflow: plan goals, assign officers, report results with
                evidence, review them, and produce Fomu Na. 3 without retyping
                a single figure.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href={APP_HREF} className={btnGold}>
                  Open the System
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>

                <a href="#workflow" className={btnGhostDark}>
                  See how it works
                </a>
              </div>

              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-sidebar-border pt-7 sm:gap-8">
                {[
                  ["4", "reporting quarters"],
                  [String(roleDefs.length), "user roles"],
                  [String(modules), "connected modules"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="sr-only">{label}</dt>
                    <dd className="text-3xl font-bold tabular-nums text-sidebar-primary sm:text-4xl">
                      {value}
                    </dd>
                    <p className="mt-1.5 text-xs leading-relaxed text-sidebar-foreground/60 sm:text-sm">
                      {label}
                    </p>
                  </div>
                ))}
              </dl>
            </div>

            {/* Fomu Na. 3 report preview */}
            <div
              role="img"
              aria-label="Preview of the Fomu Na. 3 quarterly implementation table inside CDPMS"
              className="relative mx-auto w-full max-w-xl lg:max-w-none"
            >
              <div
                aria-hidden
                className="absolute -inset-4 rounded-[2rem] bg-sidebar-primary/5 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-2xl shadow-black/20 ring-1 ring-black/5">
                <div className="flex items-start justify-between gap-4 border-b border-gray-100 bg-gray-50/90 px-5 py-5 sm:px-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 text-green-700">
                        <FileSpreadsheet className="h-4 w-4" aria-hidden />
                      </span>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-green-700">
                        CDPMS Report Preview
                      </p>
                    </div>

                    <p className="mt-3 text-xl font-bold tracking-tight text-green-950">
                      Fomu Na. 3
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Quarterly Implementation Report
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full border border-green-200 bg-green-100 px-3 py-1.5 text-[11px] font-bold text-green-800">
                    Q2 2025/2026
                  </span>
                </div>

                <div className="divide-y divide-gray-100">
                  <div className="grid grid-cols-[minmax(0,1fr)_44px_52px_64px] gap-2 bg-gray-50 px-4 py-3 text-[9px] font-bold uppercase tracking-wide text-gray-500 sm:grid-cols-[minmax(0,1fr)_56px_64px_78px] sm:px-6">
                    <span>Activity</span>
                    <span className="text-right">Target</span>
                    <span className="text-right">Actual</span>
                    <span>Progress</span>
                  </div>

                  {sampleRows.slice(0, 4).map((r) => {
                    const progress = percent(
                      r.quarterActual,
                      r.quarterTarget,
                    );

                    return (
                      <div
                        key={r.id}
                        className="grid grid-cols-[minmax(0,1fr)_44px_52px_64px] items-center gap-2 px-4 py-4 text-xs transition-colors hover:bg-gray-50 sm:grid-cols-[minmax(0,1fr)_56px_64px_78px] sm:px-6"
                      >
                        <span className="truncate font-medium text-gray-800">
                          {r.activity}
                        </span>

                        <span className="text-right tabular-nums text-gray-500">
                          {r.quarterTarget}
                        </span>

                        <span className="text-right font-semibold tabular-nums text-gray-800">
                          {r.quarterActual}
                        </span>

                        <span className="flex flex-col gap-1.5">
                          <span
                            className={cn(
                              "font-bold tabular-nums",
                              TONE_TEXT[toneOf(progress)],
                            )}
                          >
                            {progress}%
                          </span>
                          <Meter value={progress} className="h-1.5" />
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 px-5 py-4 text-[11px] text-gray-500 sm:px-6">
                  <span>Afisa Maendeleo ya Jamii</span>
                  <span className="rounded border border-dashed border-gray-300 px-4 py-1.5">
                    Saini
                  </span>
                </div>
              </div>

              <div className="relative mt-4 flex justify-end sm:absolute sm:-bottom-7 sm:-left-7 sm:mt-0 sm:justify-start">
                <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-xl shadow-black/10 sm:px-5 sm:py-4">
                  <span className="rounded-lg bg-green-100 p-2.5 text-green-700">
                    <CheckCircle2 className="h-5 w-5" aria-hidden />
                  </span>

                  <span>
                    <span className="block text-lg font-bold tabular-nums text-green-800">
                      {summary.quarterRate}%
                    </span>
                    <span className="block text-[11px] font-medium text-gray-500">
                      Quarter attainment
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <TzStripe />
        </section>

        {/* Features */}
        <section
          id="features"
          className="scroll-mt-20 py-20 sm:py-28"
          aria-labelledby="features-title"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="features-title"
              eyebrow="Features"
              title="Everything a reporting cycle needs, in one place"
              text="Each module hands over to the next, so a figure is entered once and trusted everywhere."
            />

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ title, text, icon: Icon }, index) => (
                <article
                  key={title}
                  className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-7"
                >
                  <div
                    aria-hidden
                    className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-primary/[0.035] transition-colors group-hover:bg-primary/[0.07]"
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-md">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>

                      <span className="text-xs font-semibold tabular-nums text-muted-foreground/50">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-bold tracking-tight">
                      {title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {text}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-primary opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      System module
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                Also included:
              </span>
              {ALSO.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow */}
        <section
          id="workflow"
          className="scroll-mt-20 bg-secondary/60 py-20 sm:py-28"
          aria-labelledby="workflow-title"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="workflow-title"
              eyebrow="How it works"
              title="One quarter, five steps"
              text="The same path every officer and supervisor follows, from the first target to the signed report."
            />

            <ol className="relative mt-14 grid gap-9 sm:grid-cols-2 md:grid-cols-5 md:gap-5">
              {STEPS.map((step, index) => (
                <li key={step.title} className="relative">
                  {index < STEPS.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute left-5 top-10 hidden h-[calc(100%-1rem)] w-px bg-border md:left-10 md:top-5 md:h-px md:w-[calc(100%-1.5rem)] md:block"
                    />
                  )}

                  <div className="relative flex items-center gap-4 md:block">
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md shadow-primary/15 ring-4 ring-secondary transition-transform duration-200 hover:scale-105">
                      {index + 1}
                    </span>

                    <div className="md:mt-5">
                      <h3 className="text-lg font-bold tracking-tight">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary">
                        {step.module}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 max-w-xs text-sm leading-7 text-muted-foreground md:pr-3">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Accountability */}
        <section
          id="accountability"
          className="scroll-mt-20 py-20 sm:py-28"
          aria-labelledby="accountability-title"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16 lg:px-8">
            <div>
              <SectionHeading
                id="accountability-title"
                align="left"
                eyebrow="Accountability"
                title="Built so the numbers can be trusted"
                text="Reporting is only useful when it can be checked. These rules are part of the system, not a policy document."
              />

              <div className="mt-8 hidden rounded-2xl border border-border bg-card p-5 shadow-sm lg:block">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <ShieldCheck className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-bold">Built-in accountability</p>
                    <p className="text-xs text-muted-foreground">
                      Controls embedded in the workflow
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {SAFEGUARDS.map(({ title, text, icon: Icon }) => (
                <li
                  key={title}
                  className="group rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>

                  <h3 className="mt-5 font-bold tracking-tight">{title}</h3>

                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Roles */}
        <section
          id="roles"
          className="scroll-mt-20 bg-secondary/60 py-20 sm:py-28"
          aria-labelledby="roles-title"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="roles-title"
              eyebrow="Roles"
              title="Everyone sees what their job needs"
              text={`${ALL_PERMISSIONS.length} permissions across every module, grouped into ${roleDefs.length} roles that administrators can adjust.`}
            />

            <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-4 sm:px-6">
                <div>
                  <h3 className="text-sm font-bold">System roles</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Permission distribution by role
                  </p>
                </div>

                <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold tabular-nums">
                  {roleDefs.length} roles
                </span>
              </div>

              <ul className="divide-y divide-border">
                {roleDefs.map((role) => {
                  const share = Math.round(
                    (role.permissions.length / ALL_PERMISSIONS.length) * 100,
                  );

                  return (
                    <li
                      key={role.id}
                      className="grid items-center gap-4 px-5 py-5 transition-colors hover:bg-muted/30 sm:grid-cols-[1.1fr_1.8fr_180px] sm:gap-6 sm:px-6"
                    >
                      <div>
                        <p className="font-semibold">{role.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground sm:hidden">
                          {role.permissions.length} permissions
                        </p>
                      </div>

                      <p className="text-sm leading-6 text-muted-foreground">
                        {ROLE_HINT[
                          role.name as keyof typeof ROLE_HINT
                        ] ?? role.description}
                      </p>

                      <div className="flex items-center gap-3">
                        <div
                          className="h-2 flex-1 overflow-hidden rounded-full bg-muted"
                          aria-hidden
                        >
                          <div
                            className="h-full rounded-full bg-primary transition-all duration-500"
                            style={{ width: `${share}%` }}
                          />
                        </div>

                        <span className="w-20 text-right text-xs tabular-nums text-muted-foreground">
                          {role.permissions.length} / {ALL_PERMISSIONS.length}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section
          className="py-20 sm:py-28"
          aria-labelledby="cta-title"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative isolate overflow-hidden rounded-2xl bg-sidebar px-6 py-16 text-center text-sidebar-foreground shadow-xl shadow-sidebar/10 sm:px-12 sm:py-20">
              <div
                aria-hidden
                className="pointer-events-none absolute -left-20 -top-24 h-80 w-80 rounded-full bg-sidebar-primary/10 blur-3xl"
              />

              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-sidebar-accent/60 blur-3xl"
              />

              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage:
                    "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                  maskImage:
                    "radial-gradient(ellipse at center, black, transparent 80%)",
                }}
              />

              <div className="relative mx-auto max-w-2xl">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-sidebar-border bg-sidebar-accent/60 text-sidebar-primary">
                  <Landmark className="h-6 w-6" aria-hidden />
                </span>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-sidebar-primary">
                  Community Development Performance
                </p>

                <h2
                  id="cta-title"
                  className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl"
                >
                  Start the next quarter with every goal assigned
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-sidebar-foreground/75 sm:text-base">
                  Sign in to plan goals, report activities and prepare Fomu Na.
                  3 for your office.
                </p>

                <div className="mt-8 flex justify-center">
                  <Link href={APP_HREF} className={btnGold}>
                    Open the System
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                </div>
              </div>

              <TzStripe className="absolute inset-x-0 bottom-0" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-sidebar-border bg-sidebar text-sidebar-foreground">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10">
            <div>
              <Link
                href="/"
                className={cn("inline-flex items-center gap-3 rounded-lg", focus)}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
                  <Landmark className="h-5 w-5" aria-hidden />
                </span>

                <span className="text-lg font-bold tracking-wide">CDPMS</span>
              </Link>

              <p className="mt-5 max-w-sm text-sm leading-7 text-sidebar-foreground/65">
                Community Development Performance Management System. A shared
                record of plans, results and approvals for community development
                offices in Tanzania.
              </p>
            </div>

            <nav aria-label="Product">
              <h2 className="text-sm font-bold">Product</h2>

              <ul className="mt-5 space-y-3 text-sm text-sidebar-foreground/65">
                {[
                  ["Dashboard", "/dashboard"],
                  ["Goals", "/goals"],
                  ["Activities", "/activities"],
                  ["Quarterly Reports", "/reports"],
                  ["Performance", "/performance"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-flex items-center transition-colors hover:translate-x-0.5 hover:text-sidebar-primary"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Help and legal">
              <h2 className="text-sm font-bold">Help</h2>

              <ul className="mt-5 space-y-3 text-sm text-sidebar-foreground/65">
                {aboutInfo.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center transition-colors hover:translate-x-0.5 hover:text-sidebar-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-sidebar-border pt-7 text-xs text-sidebar-foreground/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {year} CDPMS. Prepared for community development offices
              in the United Republic of Tanzania.
            </p>
            <p className="font-medium">Version {aboutInfo.version}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  text,
  align = "center",
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
      )}
    >
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary sm:text-sm">
        {eyebrow}
      </p>

      <h2
        id={id}
        className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem]"
      >
        {title}
      </h2>

      <p className="mt-4 text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
        {text}
      </p>
    </div>
  );
}
