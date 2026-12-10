import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Topbar } from "@/components/layout/topbar";
import { ToastProvider } from "@/components/ui/toast";
import { getCurrentUser } from "@/lib/auth/guards";

export const metadata: Metadata = {
  title: {
    default: "GreatPath · Belajar coding dengan praktek langsung",
    template: "%s · GreatPath",
  },
  description:
    "Learning path coding interaktif: tulis kode langsung di browser, validasi otomatis, penjelasan per tahap, XP dan badge.",
  applicationName: "GreatPath",
};

export const viewport: Viewport = {
  themeColor: "#252627",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentUser();

  return (
    <html lang="id">
      <body className="flex min-h-dvh flex-col">
        <ToastProvider>
          <Topbar
            user={
              user
                ? { name: user.name, xp: user.xp, streakCount: user.streakCount }
                : null
            }
          />
          <main className="flex-1">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
