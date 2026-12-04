import React from "react";
import { Outlet } from "react-router-dom";

export default function SidebarLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-slate-100">
      <div className="flex-1"><Outlet /></div>
      <footer className="border-t border-slate-800 px-6 py-6 text-center text-sm text-slate-400">
        © Growth Aqusations
      </footer>
    </div>
  );
}
