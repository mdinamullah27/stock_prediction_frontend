"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Client shell that restarts the page-in animation on route change. */
export function PageShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <main id="main" tabIndex={-1} key={pathname} className="page-shell">
      {children}
    </main>
  );
}
