import type { Metadata } from "next";
import { PrototypePicker, ReplayStage } from "@/prototypes/picker";
import "@/prototypes/picker.css";
import "@/prototypes/prototype.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function PrototypesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main id="content" className="flex-1">
        <ReplayStage>{children}</ReplayStage>
      </main>
      <PrototypePicker />
    </>
  );
}
