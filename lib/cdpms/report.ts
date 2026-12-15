/** Data model for "Fomu Na. 3": quarterly implementation of planned activities. */

export interface ActivityTarget {
  id: string;
  /** Shughuli */
  activity: string;
  /** Lengo la mwaka 2025/2026 */
  annualTarget: number;
  /** Lengo la robo mwaka */
  quarterTarget: number;
  /** Utekelezaji lengo la robo mwaka */
  quarterActual: number;
  /** Utekelezaji kwa mwaka (cumulative) */
  annualActual: number;
  /** Maelezo */
  remarks?: string;
}

export type Tone = "success" | "warning" | "destructive";

export const percent = (actual: number, target: number) =>
  target > 0 ? Math.round((actual / target) * 1000) / 10 : 0;

export const toneOf = (value: number): Tone =>
  value >= 90 ? "success" : value >= 50 ? "warning" : "destructive";

export const TONE_BAR: Record<Tone, string> = {
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
};

export const TONE_TEXT: Record<Tone, string> = {
  success: "text-success",
  warning: "text-warning-ink",
  destructive: "text-destructive",
};

export function summarize(rows: ActivityTarget[]) {
  const n = rows.length || 1;
  const quarterRates = rows.map((r) => percent(r.quarterActual, r.quarterTarget));
  const annualRates = rows.map((r) => percent(r.annualActual, r.annualTarget));
  const avg = (xs: number[]) => Math.round((xs.reduce((a, b) => a + b, 0) / n) * 10) / 10;

  return {
    count: rows.length,
    quarterRate: avg(quarterRates),
    annualRate: avg(annualRates),
    met: quarterRates.filter((p) => p >= 100).length,
  };
}

/** Sample data — replace with API / database results. */
export const sampleRows: ActivityTarget[] = [
  { id: "1", activity: "Kusajili vikundi vya uzalishaji mali", annualTarget: 40, quarterTarget: 10, quarterActual: 9, annualActual: 19, remarks: "Vikundi 2 vinasubiri nyaraka" },
  { id: "2", activity: "Kutoa mafunzo ya ujasiriamali kwa vijana", annualTarget: 12, quarterTarget: 3, quarterActual: 3, annualActual: 7 },
  { id: "3", activity: "Kufuatilia mikopo ya asilimia 10 ya halmashauri", annualTarget: 24, quarterTarget: 6, quarterActual: 3, annualActual: 10, remarks: "Marejesho yamechelewa" },
  { id: "4", activity: "Mikutano ya uhamasishaji wa jamii", annualTarget: 48, quarterTarget: 12, quarterActual: 14, annualActual: 27 },
  { id: "5", activity: "Kusimamia miradi ya maendeleo ya vijiji", annualTarget: 16, quarterTarget: 4, quarterActual: 1, annualActual: 3, remarks: "Upungufu wa fedha" },
];

/** Cumulative plan vs actual (%) per quarter, for the chart. */
export const quarterlyTrend = [
  { label: "Q1", planned: 25, actual: 24 },
  { label: "Q2", planned: 50, actual: 47 },
  { label: "Q3", planned: 75, actual: null as number | null },
  { label: "Q4", planned: 100, actual: null as number | null },
];
