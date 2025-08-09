"use client";
import React from "react";
export function Sheet({ open, onOpenChange, children }:{ open:boolean, onOpenChange:(v:boolean)=>void, children:React.ReactNode }) {
  return <>{children}</>;
}
export function SheetContent({ children, className='' }) { return <div className={`fixed right-0 top-0 h-full w-full sm:max-w-md bg-white shadow-xl p-6 z-50 overflow-y-auto ${className}`}>{children}</div> }
export function SheetHeader({ children }) { return <div className="mb-2">{children}</div> }
export function SheetTitle({ children }) { return <div className="text-lg font-semibold">{children}</div> }
export function SheetTrigger({ children }) { return <>{children}</> }
