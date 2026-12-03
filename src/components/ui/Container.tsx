import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const widths = {
  default: "max-w-7xl",
  narrow: "max-w-5xl",
};

type ContainerProps = {
  size?: keyof typeof widths;
  className?: string;
  children: ReactNode;
};

export function Container({ size = "default", className, children }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", widths[size], className)}>
      {children}
    </div>
  );
}
