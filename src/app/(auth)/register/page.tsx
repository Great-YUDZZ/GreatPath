import Link from "next/link";
import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = { title: "Daftar" };

export default function RegisterPage() {
  return (
    <AuthShell
      title="Mulai belajar sekarang"
      subtitle="Buat akun gratis, progress dan XP-mu tersimpan otomatis."
      footer={
        <>
          Sudah punya akun?{" "}
          <Link href="/login" className="font-bold text-cyan-bright hover:underline">
            Masuk
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
