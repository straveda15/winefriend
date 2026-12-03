import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";

export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <main className="wf-page-main">{children}</main>
      <Footer />
    </>
  );
}
