import React from "react";
export function Badge({ children, className='' }) {
  return <span className={`inline-block rounded-full bg-indigo-100 text-indigo-700 px-2.5 py-1 text-xs font-medium ${className}`}>{children}</span>;
}
