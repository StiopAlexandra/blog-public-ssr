import "./globals.css";
import { TopNav } from "@/components/TopNav";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Blog",
    template: "%s",
  },
  description: "Blog public – articole și comentarii",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body className="h-screen bg-bgui text-slate-900 flex flex-col">
        <TopNav />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto p-4">{children}</div>
        </main>
      </body>
    </html>
  );
}
