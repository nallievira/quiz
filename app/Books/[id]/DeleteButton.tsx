"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteButton({ id }: { id: number }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm("Yakin ingin menghapus buku ini?")) return;

    setLoading(true);
    const res = await fetch(`/api/Book/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      router.push("/Books");
      router.refresh();
    } else {
      alert("Gagal menghapus buku");
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="btn btn-danger"
    >
      {loading ? "Deleting..." : "Delete"}
    </button>
  );
}
