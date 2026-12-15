// components/approvals/approval-history.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TimelineEntry } from "@/components/activities/types";

/** Submission and review events only; drafting is the officer's own business. */
const isReviewEvent = (e: TimelineEntry) => !/started|draft saved|attached|removed/i.test(e.action);

export function ApprovalHistory({ entries }: { entries: TimelineEntry[] }) {
  const events = entries.filter(isReviewEvent);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Approval History</CardTitle>
      </CardHeader>

      <CardContent>
        {events.length === 0 ? (
          <p className="text-sm text-muted-foreground">No review activity yet.</p>
        ) : (
          <ol className="relative space-y-4 border-l pl-5 text-sm">
            {[...events].reverse().map((e, i) => (
              <li key={i} className="relative flex justify-between gap-3">
                <span aria-hidden className="absolute -left-6.5 top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-card" />
                <span>
                  {e.action}
                  {e.by && <span className="text-muted-foreground"> by {e.by}</span>}
                </span>
                <span className="shrink-0 text-muted-foreground">{e.date}</span>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
