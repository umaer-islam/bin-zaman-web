import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBdt(amount: number): string {
  return `৳${new Intl.NumberFormat("en-IN").format(Math.round(amount))}`;
}
