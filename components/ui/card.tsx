import React from "react";
export function Card({ className='', children }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={`rounded-2xl border bg-white ${className}`}>{children}</div>;
}
export function CardHeader({ children, className='' }) { return <div className={`p-5 ${className}`}>{children}</div>; }
export function CardTitle({ children, className='' }) { return <div className={`text-lg font-semibold ${className}`}>{children}</div>; }
export function CardDescription({ children, className='' }) { return <div className={`text-sm text-slate-600 ${className}`}>{children}</div>; }
export function CardContent({ children, className='' }) { return <div className={`p-5 pt-0 ${className}`}>{children}</div>; }
export function CardFooter({ children, className='' }) { return <div className={`p-5 pt-0 ${className}`}>{children}</div>; }
