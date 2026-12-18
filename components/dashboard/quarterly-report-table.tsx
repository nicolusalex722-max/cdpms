import { Meter } from "./meter";
import {
  type ActivityTarget,
  TONE_TEXT,
  percent,
  toneOf,
} from "@/lib/cdpms/report";
import { cn } from "@/lib/utils";

interface QuarterlyReportTableProps {
  rows: ActivityTarget[];
  /** Financial year shown in the "Lengo la mwaka" heading */
  fiscalYear?: string;
  from?: string;
  to?: string;
  station?: string;
  officer?: { name?: string; title?: string };
}

const headers = (fiscalYear: string) => [
  { sw: "NA", en: "No." },
  { sw: `Lengo la mwaka ${fiscalYear}`, en: "Annual target" },
  { sw: "Lengo la robo mwaka", en: "Quarter target" },
  { sw: "Utekelezaji lengo la robo mwaka", en: "Quarter actual" },
  { sw: "% ya utekelezaji wa lengo la robo mwaka", en: "Quarter %" },
  { sw: "Utekelezaji kwa mwaka", en: "Annual actual" },
  { sw: "% ya utekelezaji kwa mwaka", en: "Annual %" },
  { sw: "Maelezo", en: "Remarks" },
];

export function QuarterlyReportTable({
  rows,
  fiscalYear = "2025/2026",
  from = "…",
  to = "…",
  station = "…",
  officer,
}: QuarterlyReportTableProps) {
  return (
    <section className="overflow-hidden rounded-xl border bg-card shadow-sm">
      {/* Form title */}
      <div className="border-b bg-sidebar px-5 py-4 text-sidebar-foreground">
        <p className="text-xs font-semibold text-sidebar-primary">Fomu Na. 3</p>
        <h3 className="mt-0.5 text-base font-semibold">
          Jedwali la uwasilishaji wa shughuli zilizopangwa kutekelezwa kwa kipindi cha robo
        </h3>

        <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-sm">
          <Meta label="Tarehe" value={from} />
          <Meta label="Hadi" value={to} />
          <Meta label="Kituo cha kazi" value={station} />
        </dl>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-240 border-collapse text-sm">
          <caption className="sr-only">Fomu Na. 3: quarterly implementation of planned activities</caption>
          <thead>
            <tr className="bg-secondary text-secondary-foreground">
              {headers(fiscalYear).map((h) => (
                <th
                  key={h.sw}
                  scope="col"
                  className="border-b px-3 py-3 text-left align-bottom font-semibold"
                >
                  <span className="block">{h.sw}</span>
                  <span className="block text-xs font-normal text-muted-foreground">
                    {h.en}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={8} className="px-3 py-10 text-center text-muted-foreground">
                  No activities are planned for this quarter.
                </td>
              </tr>
            )}
            {rows.map((row, i) => {
              const q = percent(row.quarterActual, row.quarterTarget);
              const a = percent(row.annualActual, row.annualTarget);

              return (
                <tr key={row.id} className="border-b last:border-0 even:bg-muted/40">
                  <td className="px-3 py-3 text-muted-foreground tabular-nums">{i + 1}</td>
                  <td className="px-3 py-3">
                    <p className="font-medium">{row.activity}</p>
                    <p className="tabular-nums text-muted-foreground">{row.annualTarget}</p>
                  </td>
                  <td className="px-3 py-3 tabular-nums">{row.quarterTarget}</td>
                  <td className="px-3 py-3 tabular-nums">{row.quarterActual}</td>
                  <td className="px-3 py-3"><Rate value={q} /></td>
                  <td className="px-3 py-3 tabular-nums">{row.annualActual}</td>
                  <td className="px-3 py-3"><Rate value={a} /></td>
                  <td className="px-3 py-3 text-muted-foreground">{row.remarks ?? "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Sign-off */}
      <div className="grid gap-4 border-t bg-muted/40 px-5 py-4 text-sm md:grid-cols-3">
        <Sign label="Jina la Afisa Maendeleo ya Jamii" value={officer?.name} />
        <Sign label="Cheo" value={officer?.title} />
        <Sign label="Saini" />
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <dt className="text-sidebar-foreground/70">{label}:</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

function Rate({ value }: { value: number }) {
  return (
    <div className="flex w-28 flex-col gap-1.5">
      <span className={cn("font-semibold tabular-nums", TONE_TEXT[toneOf(value)])}>
        {value}%
      </span>
      <Meter value={value} />
    </div>
  );
}

function Sign({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-4 min-h-6 border-b border-dashed border-foreground/40 pb-1 font-medium">
        {value}
      </p>
    </div>
  );
}
