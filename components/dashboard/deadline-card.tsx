import { cn } from "@/lib/utils";

interface Deadline {
  title: string;
  /** Due date, e.g. "31 Dec 2025" */
  date: string;
  /** e.g. "21 days left" */
  remaining?: string;
  urgent?: boolean;
}

interface DeadlineCardProps {
  items: Deadline[];
}

export function DeadlineCard({ items }: DeadlineCardProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <h3 className="mb-4 font-semibold">Upcoming Deadlines</h3>

      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">No upcoming deadlines.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item.title} className="flex items-center justify-between gap-3 text-sm">
              <div className="min-w-0">
                <p className="font-medium">{item.title}</p>
                {item.remaining && (
                  <p className={cn("text-xs", item.urgent ? "font-semibold text-warning-ink" : "text-muted-foreground")}>
                    {item.remaining}
                  </p>
                )}
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold",
                  item.urgent ? "bg-gold/30 text-warning-ink" : "bg-muted text-muted-foreground",
                )}
              >
                {item.date}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
