import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export const isRouteActive = (href: string, pathname: string) => {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
};

export function getTailwindClassFromColor(
  color: string,
  options: { text?: boolean; bg?: boolean; border?: boolean }
): string {
  const classes: string[] = [];
  if (options.text) classes.push(`text-${color}-800`);
  if (options.bg) classes.push(`bg-${color}-100`);
  if (options.border) classes.push(`border-${color}-200`);
  // Se nenhuma opção for true, aplica padrão (texto + bg)
  if (classes.length === 0)
    classes.push(`text-${color}-800`, `bg-${color}-100`);
  console.log("classes", classes);
  return classes.join(" ");
}
