import type { ReactNode } from "react";

export interface SidebarProps {
  children?: ReactNode;
}

export function Sidebar({ children }: SidebarProps) {
  return <aside className="w-56 shrink-0 border-r border-gray-200 p-4">{children}</aside>;
}
