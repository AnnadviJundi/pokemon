import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 pt-10 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8",
        className
      )}
    >
      <div className="max-w-3xl">
        <h1 className="text-4xl font-black leading-none text-[var(--pokedex-ink)] sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </section>
  );
}
