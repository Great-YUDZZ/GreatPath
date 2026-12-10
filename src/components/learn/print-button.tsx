"use client";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

/** Tombol cetak sertifikat (memakai dialog print bawaan browser). */
export function PrintButton() {
  return (
    <Button variant="secondary" size="sm" onClick={() => window.print()} className="no-print">
      <Icon name="certificate-award" size={15} />
      Cetak / simpan PDF
    </Button>
  );
}
