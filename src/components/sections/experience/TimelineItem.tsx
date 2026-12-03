import { Icon } from "@/components/ui/Icon";
import { TagList } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import type { ExperienceItem } from "@/types/portfolio";

type TimelineItemProps = ExperienceItem & {
  typeLabel: string;
};

export function TimelineItem({
  type,
  typeLabel,
  title,
  organization,
  period,
  location,
  description,
  technologies,
}: TimelineItemProps) {
  const isWork = type === "work";

  return (
    <>
      <div
        className={cn(
          "absolute top-0 left-2 h-4 w-4 rounded-full border-2 border-primary transition-all duration-500 sm:left-6",
          isWork ? "bg-primary" : "bg-background",
        )}
      />
      <div className="group relative rounded-2xl border border-foreground/5 bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/30">
        <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="relative">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <Icon name={isWork ? "briefcase" : "graduation-cap"} className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">{typeLabel}</span>
              </div>
              <h3 className="font-display text-xl text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                {title}
              </h3>
              {organization && <p className="mt-1 text-foreground/70">{organization}</p>}
            </div>
            <div className="flex flex-col items-end gap-1 text-sm text-foreground/50">
              <div className="flex items-center gap-1">
                <Icon name="calendar" className="h-4 w-4" />
                {period}
              </div>
              {location && (
                <div className="flex items-center gap-1">
                  <Icon name="map-pin" className="h-4 w-4" />
                  {location}
                </div>
              )}
            </div>
          </div>
          <p className="mb-4 leading-relaxed text-foreground/60">{description}</p>
          <TagList tags={technologies} variant="subtle-interactive" />
        </div>
      </div>
    </>
  );
}
