interface Activity {
  title: string;
  time: string;
}

interface ActivityCardProps {
  activities: Activity[];
}

export function ActivityCard({ activities }: ActivityCardProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <h3 className="mb-4 font-semibold">Recent Activity</h3>

      <ol className="relative space-y-4 border-l border-border pl-4">
        {activities.map((item, index) => (
          <li key={index} className="relative flex justify-between gap-3 text-sm">
            <span
              aria-hidden
              className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-card"
            />
            <span>{item.title}</span>
            <span className="shrink-0 text-muted-foreground">{item.time}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
