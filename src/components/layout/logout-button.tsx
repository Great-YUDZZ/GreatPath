"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";

/** Tombol keluar: hapus cookie session di server lalu kembali ke landing. */
export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={logout}
      disabled={loading}
      className="flex h-9 w-9 items-center justify-center rounded-control text-muted transition-colors hover:bg-elevated hover:text-text-primary disabled:opacity-50"
      aria-label="Keluar"
      title="Keluar"
    >
      <Icon name="terminal-cli" size={18} />
    </button>
  );
}
