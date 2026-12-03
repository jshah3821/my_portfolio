import { cn } from "@/lib/cn";
import type { FormField as FormFieldConfig } from "@/types/portfolio";

const controlClassName =
  "w-full min-w-0 rounded-md border border-foreground/10 bg-foreground/5 px-3 text-base text-foreground shadow-xs outline-none transition-[color,box-shadow,border-color] placeholder:text-foreground/30 focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm";

export function FormField({ name, label, type, placeholder, required, rows, width }: FormFieldConfig) {
  return (
    <div className={cn("space-y-2", width === "full" && "sm:col-span-2")}>
      <label htmlFor={name} className="flex items-center gap-2 text-sm leading-none font-medium text-foreground/80 select-none">
        {label}
        {required && <span className="text-primary">*</span>}
      </label>
      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          required={required}
          rows={rows}
          className={cn(controlClassName, "flex min-h-16 resize-none py-2")}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          className={cn(controlClassName, "h-9 py-1")}
        />
      )}
    </div>
  );
}
