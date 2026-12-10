import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { getCurrentUser } from "@/lib/auth/guards";

export const metadata: Metadata = { title: "Masuk" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  // Cek ke database, bukan hanya cookie: cookie basi tidak boleh memicu loop.
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <AuthShell
      title="Selamat datang kembali"
      subtitle="Masuk untuk melanjutkan learning path-mu."
      footer={
        <>
          Belum punya akun?{" "}
          <Link href="/register" className="font-bold text-cyan-bright hover:underline">
            Daftar gratis
          </Link>
        </>
      }
    >
      <LoginForm nextPath={next} />
    </AuthShell>
  );
}
