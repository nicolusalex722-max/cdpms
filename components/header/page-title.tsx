interface PageTitleProps {
  title: string;
  description?: string;
}

export function PageTitle({ title, description }: PageTitleProps) {
  return (
    <div>
      <h1 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
        {title}
      </h1>

      {description && (
        <p className="mt-0.5 hidden text-sm text-muted-foreground sm:block">
          {description}
        </p>
      )}
    </div>
  );
}
