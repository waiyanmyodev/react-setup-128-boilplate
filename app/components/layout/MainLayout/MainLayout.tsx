import type { ReactNode } from "react";

import { Header } from "~/components/layout/Header";

export interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 p-4">{children}</main>
    </div>
  );
}
