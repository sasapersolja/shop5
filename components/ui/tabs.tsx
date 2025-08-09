"use client";
import React, { useState } from "react";
export function Tabs({ defaultValue, children }:{ defaultValue:string, children:React.ReactNode }){
  return <div>{children}</div>;
}
export function TabsList({ children }:{ children:React.ReactNode }){ return <div className="inline-flex gap-2 rounded-xl border p-1">{children}</div>}
export function TabsTrigger({ value, children }:{ value:string, children:React.ReactNode }){ return <button className="px-3 py-1.5 text-sm rounded-lg hover:bg-slate-100">{children}</button>}
export function TabsContent({ value, children }:{ value:string, children:React.ReactNode }){ return <div>{children}</div>}
