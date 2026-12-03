import { createElement, type SVGProps } from "react";
import { icons, type IconName, type SvgElement } from "./icons";

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 24, strokeWidth = 2, ...props }: IconProps) {
  const hasLabel = "aria-label" in props || "role" in props || "title" in props;
  const elements: readonly SvgElement[] = icons[name];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={hasLabel ? undefined : true}
      {...props}
    >
      {elements.map(([tag, attrs], index) => createElement(tag, { key: index, ...attrs }))}
    </svg>
  );
}
