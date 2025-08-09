"use client";
import React from "react";
import clsx from "clsx";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean, variant?: "default" | "outline", size?: "sm" | "md" | "lg" };
export function Button({ className, variant="default", size="md", children, asChild, ...props }: Props) {
  const base = "inline-flex items-center justify-center rounded-2xl border transition px-4 py-2 text-sm font-medium shadow-sm";
  const styles = variant === "outline" ? "border-slate-300 bg-white hover:bg-slate-50" : "border-transparent bg-indigo-600 text-white hover:bg-indigo-500";
  const sz = size === "lg" ? "px-5 py-3 text-base" : size === "sm" ? "px-3 py-1.5 text-xs" : "";
  return <button className={clsx(base, styles, sz, className)} {...props}>{children}</button>;
}
