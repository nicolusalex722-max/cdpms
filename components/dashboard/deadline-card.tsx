import { cn } from "@/lib/utils";

interface Deadline {
  title: string;
  date: string;
  urgent?: boolean;
}

interface DeadlineCardProps {
  items: Deadline[];
}

export function DeadlineCard({ items }: DeadlineCardProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <h3 className="mb-4 font-semibold">Upcoming Deadlines</h3>

      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex items-center justify-between gap-3 text-sm">
            <span>{item.title}</span>
            <span
              className={cn(
                "shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold",
                item.urgent
                  ? "bg-gold/30 text-warning-ink"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {item.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
