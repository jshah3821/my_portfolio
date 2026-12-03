import { Icon } from "@/components/ui/Icon";
import type { Stat } from "@/types/portfolio";

export function StatCard({ value, label, icon }: Stat) {
  return (
    <div className="group relative h-full rounded-2xl border border-foreground/5 bg-surface p-6 transition-all duration-500 hover:-translate-y-2 hover:border-primary/30">
      <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="relative">
        <Icon name={icon} className="mb-4 h-6 w-6 text-primary" />
        <div className="mb-2 font-display text-4xl font-bold tracking-tight text-foreground lg:text-5xl">{value}</div>
        <div className="text-sm text-foreground/50">{label}</div>
      </div>
    </div>
  );
}
