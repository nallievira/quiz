import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-1 fw-bold text-primary">404</h1>
      <h2 className="mb-3">Halaman Tidak Ditemukan</h2>
      <p className="mb-4 text-muted">
        Sepertinya halaman yang kamu cari tidak ada. Coba kembali ke halaman utama.
      </p>
      <Link href="/" className="btn btn-primary">
        Kembali ke Home
      </Link>
    </div>
  );
}
