import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges tailwind classes and resolves conflicts safely.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
